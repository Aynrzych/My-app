import express from "express";
import pool from "../Config/db.js";
import Iyzipay from "iyzipay";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();


const iyzipay = new Iyzipay({
    apiKey: process.env.IYZICO_API_KEY,
    secretKey: process.env.IYZICO_SECRET_KEY,
    uri: process.env.IYZICO_URL
});
router.get('/my-orders/:userId', async (req, res) => {
    try {
        const { userId } = req.params;

        const result = await pool.query(
            `SELECT 
                u.email as account_email, 
                o.id as order_id, 
                o.total_price, 
                o.status, 
                o.created_at,
                a.first_name, a.last_name, a.phone, a.city, a.district, a.full_address,
                json_agg(json_build_object(
                    'name', p.name,
                    'qty', oi.quantity,
                    'price', oi.price
                )) as items
            FROM users u
            LEFT JOIN orders o ON u.id = o.user_id
            LEFT JOIN addresses a ON o.address_id = a.id
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE u.id = $1
            GROUP BY u.id, o.id, a.id
            ORDER BY o.created_at DESC`,
            [userId]
        );

        res.json(result.rows);
    } catch (error) {
        console.error("DB Hatası:", error);
        res.status(500).json({ message: "Veri tabanından bilgiler çekilemedi." });
    }
});

router.post('/payment', async (req, res) => {
    try {
        const { cart, addressData, totalPrice, userId, paymentCard } = req.body;

        const request = {
            locale: Iyzipay.LOCALE.TR,
            conversationId: Math.floor(Math.random() * 1000000000).toString(),
            price: Number(totalPrice).toFixed(2).toString(),
            paidPrice: Number(totalPrice).toFixed(2).toString(),
            currency: Iyzipay.CURRENCY.TRY,
            installment: '1',
            basketId: 'B' + Date.now(),
            paymentChannel: Iyzipay.PAYMENT_CHANNEL.WEB,
            paymentGroup: Iyzipay.PAYMENT_GROUP.PRODUCT,
            paymentCard: {
                cardHolderName: paymentCard.cardHolderName,
                cardNumber: paymentCard.cardNumber.replace(/\s/g, ''),
                expireMonth: paymentCard.expireMonth,
                expireYear: paymentCard.expireYear.length === 2 ? `20${paymentCard.expireYear}` : paymentCard.expireYear,
                cvc: paymentCard.cvc,
                registerCard: '0'
            },
            buyer: {
                id: userId ? userId.toString() : 'GUEST_' + Date.now(),
                name: addressData.firstName.trim(),
                surname: addressData.lastName.trim(),
                gsmNumber: addressData.phone.replace(/\D/g, ''), // Sadece rakamlar
                email: addressData.email.trim().toLowerCase(), // Format hatasını önlemek için küçük harf ve trim
                identityNumber: '11111111111', 
                registrationAddress: addressData.full_address.trim(),
                ip: req.ip === '::1' ? '85.105.0.1' : req.ip,
                city: addressData.city.trim(),
                country: 'Turkey'
            },
            shippingAddress: {
                contactName: `${addressData.firstName} ${addressData.lastName}`.trim(),
                city: addressData.city.trim(),
                country: 'Turkey',
                address: addressData.full_address.trim()
            },
            billingAddress: {
                contactName: `${addressData.firstName} ${addressData.lastName}`.trim(),
                city: addressData.city.trim(),
                country: 'Turkey',
                address: addressData.full_address.trim()
            },
            basketItems: cart.map(item => ({
                id: item.id.toString(),
                name: item.name,
                category1: 'Genel',
                itemType: Iyzipay.BASKET_ITEM_TYPE.PHYSICAL,
                price: (Number(item.price) * item.quantity).toFixed(2).toString()
            }))
        };

        const createPayment = () => {
            return new Promise((resolve, reject) => {
                iyzipay.payment.create(request, (err, result) => {
                    if (err) {
                        console.error("IYZICO SYSTEM ERROR:", err);
                        reject(err);
                    } else {
                        if (result.status !== 'success') {
                            console.warn("IYZICO REJECTION:", result.errorMessage);
                        }
                        resolve(result);
                    }
                });
            });
        };

        const result = await createPayment();

        if (result.status === "success") {
            
            const addressResult = await pool.query(
                `INSERT INTO addresses 
                (user_id, address_title, first_name, last_name, email, phone, city, district, full_address) 
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
                [
                    userId || null, 
                    addressData.title || 'Ev', 
                    addressData.firstName.trim(), 
                    addressData.lastName.trim(), 
                    addressData.email.trim().toLowerCase(), 
                    addressData.phone.replace(/\D/g, ''), 
                    addressData.city.trim(), 
                    addressData.district.trim(), 
                    addressData.full_address.trim()
                ]
            );

            const addressId = addressResult.rows[0].id;

            // Siparişi oluştur (Orders Tablosu)
            const orderResult = await pool.query(
                `INSERT INTO orders (user_id, address_id, total_price, status, iyzico_payment_id) 
                 VALUES ($1, $2, $3, $4, $5) RETURNING id`,
                [userId || null, addressId, totalPrice, 'completed', result.paymentId]
            );

            const orderId = orderResult.rows[0].id;

            for (const item of cart) {
                await pool.query(
                    `INSERT INTO order_items (order_id, product_id, quantity, price) 
                     VALUES ($1, $2, $3, $4)`,
                    [orderId, item.id, item.quantity, item.price]
                );
            }

            return res.status(200).json({
                status: "success",
                message: "Ödeme ve sipariş kaydı tamamlandı.",
                paymentId: result.paymentId
            });

        } else {
            return res.status(200).json({
                status: "failure",
                errorMessage: result.errorMessage || "Ödeme reddedildi."
            });
        }

    } catch (error) {
        console.error("Kritik Backend Hatası:", error);
        res.status(500).json({ 
            status: "error", 
            message: "Sunucu tarafında bir hata oluştu.",
            detail: error.message 
        });
    }
});

export default router;
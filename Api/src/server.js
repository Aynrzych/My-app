import express from "express"
import cors from 'cors'
import userRouter from "./routes/users.js"
import authRouter from "./routes/auth.js"
import categoryRouter from "./routes/categories.js"
import productRouter from "./routes/products.js"
import orderRouter from "./routes/order.js"
import path from 'path';
import { fileURLToPath } from 'url';
import Iyzipay from "iyzipay"
import dotenv from "dotenv"
dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
app.use(express.json())
app.use(cors());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
const port = 5000;



app.use("/api/auth",authRouter);
app.use("/api/users",userRouter);
app.use("/api/categories",categoryRouter);
app.use("/api/products",productRouter);
app.use("/api/order",orderRouter);

const iyzipay=new Iyzipay({
    apiKey:process.env.IYZICO_API_KEY,
    secretKey:process.env.IYZICO_SECRET_KEY,
    uri:process.env.IYZICO_URL
})


app.listen(port, (err) => {
    if (err) {
        console.error('Sunucu başlatılamadı', err.stack);  
    } else {
        console.log(`Sunucu ${port} portunda çalışıyor`);  
    }
})
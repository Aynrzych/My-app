import express from "express"
import db from "../Config/db.js"
import authenticateJWT from "../Middleware/auth.js"
import { validateProduct } from "../Models/products.js"
import { upload } from "../Middleware/multer.js"

const router= express.Router();

router.get('/vitrin',async(req,res)=>{
    try{
        const vitrinUrunler= await db.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            ORDER BY p.id DESC
            LIMIT 3
        `);
    res.json(vitrinUrunler.rows)
} catch(err){
    console.error("Vitrin Hatası:", err); 
    return res.status(500).json({ message: "Ürünler getirilemedi" });
}
    });
    router.get('/benzer', async (req, res) => {
    const { cat, current } = req.query;
    
    try {
        const benzerUrunler = await db.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            WHERE p.category_id = $1 AND p.id != $2  -- "p.id" diyerek belirsizliği çözdük
            ORDER BY p.id DESC
            LIMIT 3
        `, [cat, current]);

        res.json(benzerUrunler.rows);
    } catch (err) {
        console.error("Benzer Ürün Hatası:", err); 
        return res.status(500).json({ message: "Ürünler getirilemedi" });
    }
});

router.get('/',async(req,res)=>{
    try{
    const Urunler= await db.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            ORDER BY p.id DESC
        `);
    res.json(Urunler.rows)
}catch{
    return res.status(500).json({ message: "Ürünler getirilemedi" });
}
  
})

router.post('/',upload.single('image'),authenticateJWT ,async(req,res)=>
    {

    const {error} = validateProduct(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    const {name,description,price,category_id} = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;
    try{
        const gecici= await db.query("SELECT * FROM products WHERE name=$1 AND description=$2",[name, description]);

        if(gecici.rows.length>0){
            return res.status(400).json({message: "Bu ürün zaten kayıtlı"})
        }
        const newProduct = await db.query("INSERT INTO products (name, description, price,category_id,image_url) VALUES ($1, $2, $3, $4 ,$5) RETURNING *",
        [name, description, price,category_id, image_url]);
        res.status(201).json({message:"Yeni Ürün Eklendi", product: newProduct.rows[0]});

    }catch(err){
        console.error(err.message);
         res.status(500).json({message:"Sunucu hatası"});
        }

    

}
)
router.delete('/:id', authenticateJWT,async(req,res)=>{
    const {id} = req.params;
    try{
        const mevcutUrun = await db.query("SELECT *FROM products WHERE id=$1",[id]);
        if(mevcutUrun.rows.length === 0){
            return res.status(404).json({message: "Ürün bulunamadı."});
        }
        const silinenUrun= await db.query("DELETE FROM products WHERE id=$1 RETURNING id",[id]);
        res.status(200).json({message:"Ürün Başarıyla silindi.",product:silinenUrun.rows[0]});
        } catch(err){
            console.error(err.message);
            res.status(500).json({message:"Sunucu hatası"});
        }
    

})
router.put("/:id", upload.single('image'), authenticateJWT, async(req,res)=>{
    const {id} =req.params;
    const {error} = validateProduct(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    const {name, description, price, category_id} = req.body;
    try{
        const mevcutUrun= await db.query("SELECT * FROM products WHERE id=$1 ",[id]);

        if(mevcutUrun.rows.length === 0){
            return res.status(400).json({message: "Bu ürün  kayıtlı değil."})
        }
        const image_url = req.file ? `/uploads/${req.file.filename}` : mevcutUrun.rows[0].image_url;

         const guncellenenUrun= await db.query("UPDATE products SET name=$1 , description=$2 , price=$3 , category_id=$4, image_url=$5 WHERE id=$6 RETURNING id, name,category_id,description,price",[name, description, price, category_id, image_url,id]);
         
         res.status(201).json({message:"Ürün Başarıyla Güncellendi", product: guncellenenUrun.rows[0]});
         
         
}catch(err){
    console.error(err.message);
    res.status(500).json({message:"Sunucu hatası"});
}})


export default router
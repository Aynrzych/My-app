import express from "express"
import db from "../Config/db.js"
import authenticateJWT from "../Middleware/auth.js"
import { validateCategories } from "../Models/categories.js"

const router= express.Router()

router.get('/',async(req,res)=>{
    try{
    const Kategoriler= await db.query("SELECT * FROM categories ORDER BY id DESC " );
    res.json(Kategoriler.rows)
}catch{
    return res.status(500).json({message:"HATA"});
}
  
})


router.post('/' ,authenticateJWT ,async(req,res)=>
    {

    const {error} = validateCategories(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    const {name} = req.body;
    try{
        const gecici= await db.query("SELECT * FROM categories WHERE name=$1 ",[name]);

        if(gecici.rows.length>0){
            return res.status(400).json({message: "Bu kategori zaten kayıtlı"})
        }
        const newCategory = await db.query("INSERT INTO categories (name) VALUES ($1) RETURNING id, name",
        [name]);
        res.status(201).json({message:"Yeni Kategori Eklendi", category: newCategory.rows[0]});

    }catch(err){
        console.error(err.message);
         res.status(500).json({message:"Sunucu hatası"});
        }

    

})
router.delete('/:id', authenticateJWT,async(req,res)=>{
    const {id} = req.params;
    try{
        const mevcutKategori = await db.query("SELECT *FROM categories WHERE id=$1",[id]);
        if(mevcutKategori.rows.length === 0){
            return res.status(404).json({message: "Kategori bulunamadı."});
        }
        const silinenKategori= await db.query("DELETE FROM categories WHERE id=$1 RETURNING id",[id]);
        res.status(200).json({message:"Kategori Başarıyla silindi.",category:silinenKategori.rows[0]});
        } catch(err){
            console.error(err.message);
            res.status(500).json({message:"Sunucu hatası"});
        }
    

})
router.put("/:id", authenticateJWT, async(req,res)=>{
    const {id} =req.params;
    const {error} = validateCategories(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    const {name} = req.body;
    try{
        const mevcutKategori= await db.query("SELECT * FROM categories WHERE name=$1 ",[name]);

        if(mevcutKategori.rows.length>0){
            return res.status(400).json({message: "Bu kategori zaten kayıtlı"})
        }
         const guncellenenKategori= await db.query("UPDATE categories SET name=$1 WHERE id=$2 RETURNING id, name",[name, id]);
         res.status(201).json({message:"Kategori Başarıyla Güncellendi", category: guncellenenKategori.rows[0]});
         
         
}catch(err){
    console.error(err.message);
    res.status(500).json({message:"Sunucu hatası"});
}})

 export default router
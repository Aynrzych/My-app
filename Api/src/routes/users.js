import express from "express"
import authenticateJWT from "../Middleware/auth.js"
import { validateAdmin } from "../Models/auth.js";
import db from "../Config/db.js"
import bcrypt from "bcrypt"


const router = express.Router()

const isAdmin = (req,res,next) =>{
    if(req.user && req.user.role=='admin'){
        next();
    }else{  
    return res.status(403).json({message: "Yetkiniz bulunmamaktadır."})}
 };
router.get('/Admin', authenticateJWT, isAdmin, (req,res)=>{
     return res.status(200).json({message: "Yönetici Paneline Hoşgeldiniz."})
})

router.get("/", authenticateJWT, isAdmin, async (req, res) => {
    try {
        const users = await db.query("SELECT *FROM users ORDER BY id DESC");
        res.status(200).json(users.rows);
    } catch (err) {
        res.status(500).json({ message: "Listeleme hatası" });
    }
});

router.post('/' ,authenticateJWT ,async(req,res)=>
    {
    const {error} = validateAdmin(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    const {username,email,password,role} = req.body;
    try{
        const gecici= await db.query("SELECT * FROM users WHERE email=$1 ",[email]);

        if(gecici.rows.length>0){
            return res.status(400).json({message: "Bu kullanıcı zaten kayıtlı"})
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const newKullanıcı = await db.query("INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, username, email, role",
        [username, email, hashedPassword, role]);
        res.status(201).json({message:"Yeni Kullanıcı Eklendi", user: newKullanıcı.rows[0]});

    }catch(err){
        console.error(err.message);
         res.status(500).json({message:"Sunucu hatası"});
        }});

  router.delete("/:id", authenticateJWT, isAdmin, async (req, res) => {
    try {
        await db.query("DELETE FROM users WHERE id = $1", [req.params.id]);
        res.status(200).json({ message: "Kullanıcı silindi" });
    } catch (err) {
        res.status(500).json({ message: "Silme hatası" });
    }
});

router.put("/:id", authenticateJWT, async(req,res)=>{
    const {id} =req.params;
    const {error} = validateAdmin(req.body);
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    const {username,email,password,role} = req.body;
    try{
        const mevcutKullanıcı= await db.query("SELECT * FROM users WHERE username=$1 ",[username]);

        if(mevcutKullanıcı.rows.length>0){
            return res.status(400).json({message: "Bu kullanıcı zaten kayıtlı"})
        }
         const guncellenenKullanıcı= await db.query("UPDATE users SET username=$1, email=$2, password=$3, role=$4 WHERE id=$5 RETURNING id, username, email, role",[username, email, password, role, id]);
         res.status(201).json({message:"Kullanıcı Başarıyla Güncellendi", user: guncellenenKullanıcı.rows[0]});
         
         
}catch(err){
    console.error(err.message);
    res.status(500).json({message:"Sunucu hatası"});
}})





export default router
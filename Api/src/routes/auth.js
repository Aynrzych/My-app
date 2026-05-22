import express from "express"
import db from "../Config/db.js"
import bcrypt from "bcrypt"
import {validateAuth} from "../Models/auth.js"
import jwt from "jsonwebtoken" 
import authenticateJWT from "../Middleware/auth.js"

const router = express.Router()

 router.post("/", async(req,res) =>{
    const {error} = validateAuth(req.body);
    
    if(error){
        return res.status(400).json({message: error.details[0].message});
    }
    const {username,email,password} =req.body;

  try {
    const gecici = await db.query("SELECT * FROM users WHERE email =$1",[email]);
  
    if (gecici.rows.length >0){
     return res.status(400).json({message: "Bu email zaten kayıtlı"});
  }
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = await db.query("INSERT INTO users (username,email,password) VALUES ($1,$2,$3) RETURNING id ,username, email",[username,email,hashedPassword]);
    res.status(201).json({message: "Kullanıcı başarıyla oluşturuldu", user: newUser.rows[0]});

} catch(err){
    console.error(err.message);
        res.status(500).json({message: "Sunucu hatası"});
}

})
router.post("/login", async(req,res) =>{
    console.log(req.body);
    const {email,password} = req.body;
    try{ 
        const gecici = await db.query("SELECT * FROM users WHERE email =$1 ",[email]);
        if(gecici.rows.length === 0 ){
            return res.status(400).json({message: "Hatalı email veya şifre"});
        }
        const user = gecici.rows[0];
        
        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
           return res.status(400).json({ message: "Hatalı email veya şifre" });
        }
        const token = jwt.sign({id: user.id , role: user.role},'jwtPrivateKey')

        return res.status(200).json({ 
            message: "Giriş Başarılı", 
            token: token,
            role: user.role,
            username: user.username,
            id: user.id,
        });   
    }catch(err){
        console.error(err);
        res.status(500).json({message: "Sunucu hatası"});
    }
        
     
});
 



 export default router

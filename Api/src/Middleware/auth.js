import jwt from  "jsonwebtoken"
const jwtPrivateKey = "jwtPrivateKey";

const authenticateJWT = (req,res,next) =>{
   console.log(req.headers);
   const authHeader = req.headers.authorization; 
   
   if(!authHeader){
     return res.status(401).json({message: "Yetkilendirme başlığı bulunamadı"})
     }
     const token = authHeader.split(' ')[1];

     if(!token){
        return res.status(401).json({message:"Token eksik"})
     }
     try{
        const decoded=jwt.verify(token,jwtPrivateKey);
        req.user= decoded;
        console.log("Token'dan çözülen kullanıcı:", req.user);
        next();

     }catch(err){
      return res.status(403).json({message: "Geçersiz ya da süresi dolmuş"})

     }
     
   }
   ; export default authenticateJWT;
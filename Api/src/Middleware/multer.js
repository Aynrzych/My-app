import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb)=>{
        cb(null, Date.now() + path.extname(file.originalname)); 
    }
});
const fileFilter = (req, file, cb) => {
  
    if (file.mimetype.startsWith('image/')) {
    cb(null, true);
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Sadece JPEG, PNG ve GIF formatındaki dosyalar yüklenebilir.'), false);
    }} else {
        cb(new Error('Sadece resim dosyaları yüklenebilir.'), false);
    }
};

 export const upload = multer({ storage, fileFilter });
 

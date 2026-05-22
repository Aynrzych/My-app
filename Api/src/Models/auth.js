import express from "express"
import Joi from "joi"


const router = express.Router()

 export const  validateAuth=(auth) => {
    const schema = Joi.object({
        username: Joi.string().min(3).max(100).required(),
        email:Joi.string().min(5).max(100).email().required(),
        password:Joi.string().min(5).required(),
    });
    return schema.validate(auth);
    }
    export const  validateAdmin=(admin) => {
    const schema = Joi.object({
        username: Joi.string().min(3).max(100).required(),
        email:Joi.string().min(5).max(100).email().required(),
        password:Joi.string().min(5).required(),
        role:Joi.string().valid('admin','user').required(),
    });
    return schema.validate(admin);
    }
 
export default router
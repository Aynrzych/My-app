import express from "express"
import Joi  from "joi"

const router = express.Router()

export const validateProduct=(product)=>{
   const schema= Joi.object({
    name: Joi.string().min(3).max(1000).required(),
    price:Joi.number().required(),
    category_id: Joi.required(),
    description:Joi.string().min(3).max(5000),
    Image_url:Joi.string().uri(),
   });
   return schema.validate(product);
}
export default router

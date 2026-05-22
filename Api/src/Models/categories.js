import express from "express"
import Joi from "joi"

const router = express.Router()

export const validateCategories=(category)=>{
   const schema= Joi.object({
    name: Joi.string().min(3).max(100).required(),
   });
   return schema.validate(category);
}
export default router

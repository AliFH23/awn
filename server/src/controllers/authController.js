import User from '../models/User.js';
import {AppError} from '../utils/AppError.js';


export const register = async (req, res , next)=>{
    try {
        const {name , email , password} = req.body;
        
        const existing = await User.findOne({email : email});
        if (existing){
            res.status(409).json({  success : false , message: "Email already in use"});
            return;
        }
        const user = await User.create({name , email,password});
        res.status(201).json({success: true , 
            user:{
                id: user.id,
                name: user.name,
                email: user.email,
                language: user.language,
            }
        })
    }
     catch (error) {
        next(error);
    }

    
}
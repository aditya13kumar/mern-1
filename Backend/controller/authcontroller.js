import User from "../model/user.model.js";
import bcrypt, { hash } from "bcryptjs";

export const signupUser = async (req, res)=>{
    try {
        const {name,email,password}= req.body;
        const userexist =  await User.findOne({email});
        if (userexist){
            return res.status(400).json({message:"user already exists"})
        }
        // HASH PASSWORD
        const hashpassword = await bcrypt.hash(password,10);
        // create user
        await User.create({
            name,
            email,
            password:hashpassword
        });
        res.status(201).json({message:"user register successfully"})
    } catch (error) {
        res.status(500).json({message:"server error",error})
    }
}


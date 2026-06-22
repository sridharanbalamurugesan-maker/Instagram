const users = require("../Modals/users");
const jwt=require('jsonwebtoken');
const bcrypt = require("bcrypt");

exports.loginUser=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await users.findOne({email});
        if(!user){
            res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
        const match=await bcrypt.compare(password,user.password);
        if(!match){
           return  res.status(401).json({message:"Password not match"})
        }
        const token=jwt.sign({id:user._id},"secretKey",{expiresIn:"10h"});
         res.json({
            success:true,
            message:"successfully Login",
            token,
            data:user
        })
    } catch (error) {
         res.status(500).json({message:error.message});
    }
}
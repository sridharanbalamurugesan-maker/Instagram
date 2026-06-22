const users = require("../Modals/users");
const bcrypt = require("bcrypt");
exports.createUser=async(req,res)=>{
    try {
        const {email,name,mobile,password}=req.body;
        const user=await users.findOne({email})
        if(user){
            res.status(400).json({
                success:false,
                message:"user Already Exist",
            })
        }
        const hashedPassword=await bcrypt.hash(password,2);
        const response=await users.create({
            email,
            name,
            mobile,
            password:hashedPassword,
        });
        res.status(200).json({
            success:true,
            message:"successfully created",
            data:response,
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}
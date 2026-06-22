const users = require("../Modals/users")
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const sentEmail = require("../Utils/sentEmail");

exports.forgotPass=async(req,res)=>{
    try {
        const {email}=req.body
        const user=await users.findOne({email});
        if(!user){
            res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
        const resetToken=crypto.randomBytes(32).toString("hex");
        user.resetToken=resetToken;
        user.resetTokenExpire=Date.now()+120 * 60 * 1000;
        await user.save();
        const resetUrl =`${process.env.FRONTEND_URL}/resetPassword/${resetToken}`;
        await sentEmail(            
            user.email,
            "Reset Password",
      
            `<h2>Password Reset</h2>

            <p>Click below link to reset password</p>

            <a href="${resetUrl}">
                Reset Password
            </a>`
        )
        console.log("Mail Sent");
        return res.status(200).json({
            success: true,
            message: "Reset password link sent successfully",
        });
    } catch (error) {
         res.status(400).json({
                success: false,
                message: error.message,
                });
    }
}
exports.validateResetToken = async (req, res) => {
    try {
        const { token } = req.params;

        const user = await users.findOne({
            resetToken: token,
            resetTokenExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "This reset link has expired or is no longer valid."
            });
        }

        res.status(200).json({
            success: true,
            message: "Valid reset link"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.resetPassword=async(req,res)=>{
    try {
       
        const {token}=req.params;
        const {password}=req.body;
        //  console.log(token);
        // console.log(password);
        const user=await users.findOne({
            resetToken:token,
            resetTokenExpire:{$gt:Date.now()},
        });
        // console.log("user",user);
        if(!user){
              return res.status(400).json({
                    success: false,
                    message:"Invalid or expired token",
                        });
                 }
                 const hashPassword=await bcrypt.hash(password,2);
                //  console.log("hashedpassword",hashPassword);
                 user.password = hashPassword;
                 user.resetToken=null;
                 user.resetTokenExpire=null;
                 await user.save(); ////want to verify 
                 res.status(200).json({
                    success:true,
                    message:"Password reset successfully",
                 })
    } catch (error) {
         res.status(500).json({
            success: false,
            message: error.message,
            });

    }
}
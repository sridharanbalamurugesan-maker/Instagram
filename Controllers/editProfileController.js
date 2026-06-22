const userProfile = require("../Modals/userProfile");
const users = require("../Modals/users")

exports.editProfile=async(req,res)=>{
    try {
        //   console.log(req.body);
        const{bio,gender}=req.body;

        const userId=req.user.id;
        // console.log("UserId",userId);
        const user=await users.findById(userId);
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
          const updateData = {
                bio,
                gender,
                };


            if (req.file) {
            updateData.profileImage = `profile/${req.file.filename}`;
            }

         const response=await userProfile.findOneAndUpdate(
               {user:userId},
                updateData,
                {new:true,upsert:true}
            )
            await users.findByIdAndUpdate(userId, {
                profile: response._id,
                });
            res.status(201).json({
                success:true,
                message:"successfully saved",
                data:response,
            })
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
exports.profileData=async(req,res)=>{
    try {
        const userId=req.user.id;
       
        const user=await userProfile.findOne({user:userId}).populate("user","name").sort({ createdAt: -1 }); 
         if(!user){
            return res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
        res.status(200).json({success:true,message:"successfully fetched",data:user})
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
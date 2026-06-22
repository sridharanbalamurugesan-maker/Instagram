const userProfile = require("../Modals/userProfile");
const users = require("../Modals/users");

exports.getAllusers=async(req,res)=>{
    try {
        const userId=req.user.id;
        const user=await users.findById(userId);
         if(!user){
            return res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
        const fetchUser=await users
            .find({ _id: { $ne: userId } })
            .select("name _id")
            .populate("profile", "profileImage")
            .lean();
        // const userData=fetchUser.map((user)=>({
        //     _id:user._id,
        //     name:user.name,
        //     profileImage:user.profile?.profileImage,
        // }));
        // console.log("fetchUser",fetchUser);
        // console.log(JSON.stringify(fetchUser, null, 2));
        res.status(200).json({
            success:true,
            data:fetchUser,
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}
exports.followUser=async(req,res)=>{
    try {
        console.log("req.params",req.params.id)
        const userId=req.user.id;
        const currentUserId=req.params.id;
        if(!userId){
            return res.status(400).json({
                success:false,
                message:"User not found",
            })
        }
        const response=await userProfile.findOneAndUpdate({user:userId}, {
                $addToSet: {
                    following: currentUserId
                }
            });

            await userProfile.findOneAndUpdate(
                    { user: currentUserId },
                    {
                        $addToSet: {
                            followers: userId
                        }
                    }
                );
              const myProfile = await userProfile.findOneAndUpdate(
    { user: userId },
    { isFollowing: true },
    { new: true }
);

console.log("myProfile", myProfile);

res.status(200).json({
    success: true,
    message: "Followed",
    data: myProfile
});
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message,
    })
}
}
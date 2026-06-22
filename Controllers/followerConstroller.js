const userProfile = require("../Modals/userProfile");

exports.getFollowers=async(req,res)=>{
    try {
        const userId=req.user.id;
        if(!userId){
            res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
        const profile=await userProfile.findOne({user:userId}).populate({
                path: "followers",
                select: "name profile",
                populate: {
                    path: "profile",
                    select: "profileImage"
                }
            });
            if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
            });
        }
        // console.log("profile",profile);
         return res.status(200).json({
            success: true,
            data: profile.followers,
        });

    } catch (error) {
         res.status(500).json({
            success:false,
            message:error.message,
    })
    }
}

exports.unfollowUser = async (req, res) => {
    const loggedInUserId = req.user.id;
    const targetUserId = req.params.id;

    // Remove target user from logged-in user's following
    await userProfile.findOneAndUpdate(
        { user: loggedInUserId },
        {
            $pull: {
                following: targetUserId,
            },
        }
    );

    // Remove logged-in user from target user's followers
    await userProfile.findOneAndUpdate(
        { user: targetUserId },
        {
            $pull: {
                followers: loggedInUserId,
            },
        }
    );

    res.status(200).json({
        success: true,
        message: "Unfollowed successfully",
    });
};
exports.getFollowing=async(req,res)=>{
    try {
        const userId=req.user.id;
        if(!userId){
            res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
        const profile=await userProfile.findOne({user:userId}).populate({
                path: "following",
                select: "name profile",
                populate: {
                    path: "profile",
                    select: "profileImage"
                }
            });
             if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
            });
        }
        // console.log("profile",profile);
         return res.status(200).json({
            success: true,
            data: profile.following,
        });

    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message,
    })
    }
}
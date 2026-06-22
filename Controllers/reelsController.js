const post = require("../Modals/post");

exports.getReels=async(req,res)=>{
    try {
        const userId=req.user.id;
        if(!userId){
          return  res.status(400).json({
                success:false,
                message:"User Not Found",
            });
        }
       const response=await post.find({mediaType:"video"}).populate({
        path: "user",
        select: "name profile",
        populate: {
            path: "profile",
            select: "profileImage userName",
        },
    })
    .sort({ createdAt: -1 });;
         res.status(200).json({
            success:true,
            message:"successfully fetched",
            data:response,
        })

    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
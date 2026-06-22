const comment = require("../Modals/comment");
const post = require("../Modals/post");

exports.postComment=async(req,res)=>{
    try {
        const {text}=req.body;
        const userId=req.user.id;
        const {postId}=req.params;
        if(!userId){
          return  res.status(400).json({
                success:false,
                message:"User Not Found",
            });
        }
        const data=await post.findById(postId);
        if(!data){
            return res.status(400).json({
                success:false,
                message:"Post Not Found",
            });
        }
        const createPost=await comment.create({
            post:postId,
            user:userId,
            text,
        })
        await post.findByIdAndUpdate(postId,{$push:{comments:createPost._id}});
        res.status(201).json({
            success:true,
            message:"Posted",
            data:createPost,
        });
    } catch (error) {
         res.status(500).json({message:error.message});
    }
}
exports.getComments=async(req,res)=>{
    try {
        const userId=req.user.id;
        const {postId}=req.params;
         if(!userId){
          return  res.status(400).json({
                success:false,
                message:"User Not Found",
            });
        }
        const data=await post.findById(postId);
        if(!data){
            return res.status(400).json({
                success:false,
                message:"Post Not Found",
            });
        }
        const response=await comment.find({post:postId},"text createdAt").populate("user" ,"name").sort({createdAt:-1});
        res.status(200).json({
            success:true,
            message:"Comments fetched successfully",
            data:response,
        })
    } catch (error) {
         res.status(500).json({message:error.message});
    }
}
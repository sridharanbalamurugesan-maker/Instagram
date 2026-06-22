const post = require("../Modals/post");
const users = require("../Modals/users");
const pagination = require("../Utils/pagination");

exports.fetchData=async(req,res)=>{
    try {
        const userId=req.user.id;
        const user=await users.findById(userId);
        const page = req.query.page || 1;
        const limit = req.query.limit || 5;
        const totalRecord = await post.countDocuments({});
         if(!user){
            return res.status(400).json({
                success:false,
                message:"User Not Found",
            })
        }
        const query = post.find({})
                .populate({
                    path: "user",
                    select: "name profile",
                    populate: {
                        path: "profile",
                        select: "profileImage bio"
                    }
                })
                .sort({ createdAt: -1 });
        const response = await pagination(query, page, limit, totalRecord);
        res.status(201).json({
                success:true,
                data:response,
            })
    } catch (error) {
         res.status(500).json({message:error.message});
    }
}
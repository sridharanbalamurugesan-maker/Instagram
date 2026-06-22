const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    caption:{
        type:String,
    },

    media:{
        type:String,
        required:true
    },

    mediaType:{
        type:String,
        enum:["image","video"],
        required:true
    },

    likes:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        index:true,
    }],

    comments:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Comment"
    }]
},
{timestamps:true}
);

module.exports=mongoose.model("Post",postSchema);
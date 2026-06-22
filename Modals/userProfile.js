const mongoose=require('mongoose')
const userProfileSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    profileImage:{
        type:String,
    },
    userName:{
        type:String,
    },
    bio:{
        type:String,
    },
     gender: {
        type:String
     },
    followers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
     }],

     following: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
     }],
    //  isFollowing:{
    //     type:Boolean,
    //     default:false,
    //  }
},{timestamps:true});
module.exports=mongoose.model("UserProfile",userProfileSchema);
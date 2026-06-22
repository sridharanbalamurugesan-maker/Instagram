const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
 name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    mobile: {
      type: String,
      required: true,
    },
    role:{
        type:String,
        enum:["Admin","User"],
        default:"User",
    },
    isBlock:{
        type:Boolean,
        default:false,
    },
    password: {
      type: String,
      required: true,
    },
    profile: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserProfile"
    },
    resetToken:{
      type:String,
    },
    resetTokenExpire:{
      type:Date
    },
},{timestamps:true});
module.exports=mongoose.model("User",userSchema);
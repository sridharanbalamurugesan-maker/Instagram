const jwt=require('jsonwebtoken');
const auth=(req,res,next)=>{
    try {
        const token=req.headers.authorization;
        if(!token){
            return res.status(401).json({message:"No token, access denied"})
        }
        const actualToken=token.startsWith("Bearer ")?token.slice(7):token;
        const decode=jwt.verify(actualToken,"secretKey");
        // console.log("decode",decode);
         req.user=decode;
            next();
    } catch (error) {
        res.status(401).json({message:"Invalid token"});
    }
}
module.exports=auth;
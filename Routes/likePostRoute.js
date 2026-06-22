const express=require('express');
const auth = require('../MiddleWare/AuthValidate');
const { likePost } = require('../Controllers/likePostController');
const router=express.Router();

router.put('/like/:postId',auth,likePost);

module.exports=router;
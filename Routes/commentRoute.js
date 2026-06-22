const express=require('express');
const auth = require('../MiddleWare/AuthValidate');
const { postComment, getComments } = require('../Controllers/commentController');
const router=express.Router();

router.post('/create-comment/:postId',auth,postComment);
router.get('/get-comments/:postId',auth,getComments);

module.exports=router;
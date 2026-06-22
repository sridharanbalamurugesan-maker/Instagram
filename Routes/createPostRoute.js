const express=require('express');
const { createPost } = require('../Controllers/createPostController');
const auth = require('../MiddleWare/AuthValidate');
const createUploads = require('../MiddleWare/multerPost');
const postUpload=createUploads("videoPosts");
const router=express.Router();

router.post('/create-post',auth,postUpload.single('media'),createPost);

module.exports=router;
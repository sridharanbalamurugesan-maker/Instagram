const express=require('express');
const auth = require('../MiddleWare/AuthValidate');
const {  followUser, getAllusers } = require('../Controllers/exploreController');
const router=express.Router();

router.get('/get-all-users',auth,getAllusers);

router.post("/follow/:id", auth, followUser);

// router.post("/unfollow/:id", auth, unfollowUser);

module.exports=router;
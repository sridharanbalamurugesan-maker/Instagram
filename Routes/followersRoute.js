const express=require('express');
const {unfollowUser, getAllFollowers, getFollowers, getFollowing } = require('../Controllers/followerConstroller');
const auth = require('../MiddleWare/AuthValidate');
const router=express.Router();

router.get('/get-followers',auth,getFollowers);
router.post('/unfollow/:id',auth,unfollowUser);
router.get('/get-following',auth,getFollowing);

module.exports=router;
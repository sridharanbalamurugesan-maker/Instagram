const express=require('express');
const auth = require('../MiddleWare/AuthValidate');
const { getReels } = require('../Controllers/reelsController');
const router=express.Router();

router.get('/get-all-reels',auth,getReels);

module.exports=router;
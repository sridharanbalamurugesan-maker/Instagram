const express=require('express');
const auth = require('../MiddleWare/AuthValidate');
const { fetchData } = require('../Controllers/homeController');
const router=express.Router();

router.get('/home-data',auth,fetchData);

module.exports=router;
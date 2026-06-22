const express=require('express');
const { loginUser } = require('../Controllers/loginController');
const auth = require('../MiddleWare/AuthValidate');
const router=express.Router();

router.post('/login',loginUser)

module.exports=router;
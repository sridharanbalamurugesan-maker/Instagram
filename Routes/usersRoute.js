const express=require('express');
const { createUser } = require('../Controllers/userController');
const router=express.Router();

router.post('/create-user',createUser);

module.exports=router;
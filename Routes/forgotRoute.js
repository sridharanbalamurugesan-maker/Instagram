const express=require('express');
const { forgotPass, validateResetToken, resetPassword } = require('../Controllers/forgotPasswordController');
const router=express.Router();

router.post('/forgot-password',forgotPass)
router.get('/validate-reset-token/:token', validateResetToken)
router.post('/reset-password/:token',resetPassword);

module.exports=router;
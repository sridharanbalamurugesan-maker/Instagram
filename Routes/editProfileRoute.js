const express=require('express');
const auth = require('../MiddleWare/AuthValidate');
const { editProfile, profileData } = require('../Controllers/editProfileController');
const createUploads = require('../MiddleWare/multer');
const profileUpload=createUploads("profile");
const router=express.Router();

router.post('/edit-profile',auth,profileUpload.single("profileImage"),editProfile);
router.get('/profile-data',auth,profileData);

module.exports=router;
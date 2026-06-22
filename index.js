const express = require("express");
const cors = require("cors");
const connect=require('./Config/config');
require("dotenv").config();
const errorHandler = require('./MiddleWare/errorHandler');
const usersRouter=require('./Routes/usersRoute');
const loginRouter=require('./Routes/loginRoute');
const forgotPass=require('./Routes/forgotRoute');
const editProfileRouter=require('./Routes/editProfileRoute');
const createPostRouter=require('./Routes/createPostRoute');
const homeRouter=require('./Routes/homeRoute');
const likeRouter=require('./Routes/likePostRoute');
const commentRouter=require('./Routes/commentRoute');
const reelsRouter=require('./Routes/reelsRoute');
const exploreRouter=require('./Routes/exploreRoute');
const followerRouter=require('./Routes/followersRoute');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/register',usersRouter);
app.use('/api',loginRouter);
app.use('/api',forgotPass)
app.use('/edit',editProfileRouter);
app.use('/post',createPostRouter);
app.use('/api',homeRouter);
app.use('/post',likeRouter);
app.use('/comment',commentRouter);
app.use('/api',reelsRouter);
app.use('/api',exploreRouter);
app.use('/api',followerRouter);

connect();
app.use("/profile", express.static("profile"));
app.use("/posts", express.static("posts"));
app.use("/videoPosts", express.static("videoPosts"));
const PORT = process.env.PORT || 5000;
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const post = require("../Modals/post");

exports.likePost=async(req,res)=>{
    try {
         const userId = req.user.id;
    const { postId } = req.params;
    // console.log("postId",postId);

    const postData = await post.findById(postId);

    if (!postData) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const alreadyLiked = postData.likes.includes(userId);

    if (alreadyLiked) {
      postData.likes.pull(userId);
    } else {
      postData.likes.push(userId);
    }

    await postData.save();

    res.json({
      success: true,
      likes: postData.likes.length,
      isLiked: !alreadyLiked,
    });
    } catch (error) {
      res.status(500).json({
      success: false,
      message: error.message,
    });
    }
}
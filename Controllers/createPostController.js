const post = require("../Modals/post");
const users = require("../Modals/users");

exports.createPost = async (req, res) => {
    try {
        const { caption } = req.body;
        const userId = req.user.id;

        const user = await users.findById(userId);

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User Not Found",
            });
        }

        const updateData = {
            caption,
            user: userId,
        };

        if (req.file) {

            updateData.mediaType = req.file.mimetype.startsWith("image/")
                ? "image"
                : "video";

            // Multer already created the folder path
            updateData.media = `${req.uploadFolder}/${req.file.filename}`;
        }

        const createdPost = await post.create(updateData);

        const response = await post
            .findById(createdPost._id)
            .populate("user", "name");

        res.status(201).json({
            success: true,
            message: "Post uploaded successfully",
            data: response,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
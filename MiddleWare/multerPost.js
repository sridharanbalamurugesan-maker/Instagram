const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const createUploads = (folderName) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const now = new Date();
      const year = now.getFullYear().toString();
      const month = String(now.getMonth() + 1).padStart(2, "0");
       const folderName = file.mimetype.startsWith("image/")
        ? "posts"
        : "videoPosts";

      // Save folder path for controller
      req.uploadFolder = `${folderName}/${year}/${month}`;

      const uploadPath = path.join(__dirname, "..", req.uploadFolder);

      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
      cb(null, uuid() + path.extname(file.originalname));
    },
  });

  return multer({
    storage,
    fileFilter: (req, file, cb) => {
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
        "image/avif",
        "video/mp4",
        "video/webm",
        "video/quicktime",
        "video/x-matroska",
        "video/avi",
        "video/x-msvideo",
      ];

      if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(
          new Error(
            "Only JPG, PNG, WEBP, AVIF, MP4, WEBM, MOV, MKV and AVI files are allowed"
          ),
          false
        );
      }
    },

    limits: {
      fileSize: 100 * 1024 * 1024,
    },
  });
};

module.exports = createUploads;
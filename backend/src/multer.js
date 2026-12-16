import multer from "multer";
import fs from "node:fs";

// The uploads folder is git-ignored, so create it on a fresh server
fs.mkdirSync("uploads", { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, res, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const filename = file.originalname.split(".")[0];
    cb(null, filename + "-" + uniqueSuffix + ".png");
  },
});

export default multer({ storage: storage });

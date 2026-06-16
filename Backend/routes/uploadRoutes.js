const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { uploadController } = require("../controllers/uploadController");
const { upload } = require("../middleware/uploadMiddleware");

router.post("/upload", upload.single("project"), uploadController);

exports.uploadRouter = router;

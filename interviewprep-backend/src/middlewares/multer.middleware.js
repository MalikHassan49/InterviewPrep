import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = path.join(
  process.cwd(),
  "uploads"
)

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, {
    recursive: true
  });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueFileName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueFileName)
  }
});

const allowedMineTypes = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
]

const upload = multer({
  storage,
  // file size limit
  limits: {
    fileSize: 10 * 1024 * 1024
  },
  // only pdf, docx allowed
  fileFilter: function (req, file, cb) {
    if (allowedMineTypes.includes(file.mimetype)) {
      // accept file
      cb(null, true)
    } else {
      cb(
        new Error("Only pdf and docx files are allowed", false)
      )
    }
  }
});

export { upload }
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {

    const fullName = `${req.body.firstName}_${req.body.lastName}`;
    const uploadPath = path.join(__dirname, "..", "uploads", fullName);

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },

  filename: function (req, file, cb) {

    if (file.fieldname === "profilePhoto") {
      cb(null, "profile.jpg");
    } 
    else if (file.fieldname === "idFront") {
      cb(null, "id_front.jpg");
    } 
    else if (file.fieldname === "idBack") {
      cb(null, "id_back.jpg");
    }
  },
});

module.exports = multer({ storage });
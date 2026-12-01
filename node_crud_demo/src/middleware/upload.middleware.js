const multer = require("multer");
const path = require("path");

const storage = multer.memoryStorage();
const allowed_Extensions = [".jpg", ".jpeg", ".png", ".webp"];
const file_filter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const allowed_mine_types = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (
        allowed_Extensions.includes(extension) &&
        allowed_mine_types.includes(file.mimetype)
    ) {
        cb(null, true);

    } else {
        cb(new Error("only .jpg, .jpeg, .png and .webp format allowed!"));
    }

};
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1
    },
    fileFilter: file_filter

});

module.exports = upload;




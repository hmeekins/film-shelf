// Hayes Meekins

const express = require("express");
const multer = require("multer");
const requireAuth = require("../middleware/requireAuth");

const {
    register,
    login,
    me,
    logout,
    uploadProfilePicture,
    changePassword,
    deleteAccount
} = require("../controllers/authController");

const router = express.Router();

const upload = multer({
    dest: "uploads/",
    limits: {
        fileSize: 2 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const allowed = ["image/jpeg", "image/png", "image/webp"];
        cb(null, allowed.includes(file.mimetype));
    }
});

router.post("/register", register);
router.post("/login", login);
router.get("/me", me);
router.post("/logout", logout);

router.post(
    "/profile-picture",
    requireAuth,
    upload.single("image"),
    uploadProfilePicture
);

router.put("/password", requireAuth, changePassword);
router.delete("/account", requireAuth, deleteAccount);

module.exports = router;
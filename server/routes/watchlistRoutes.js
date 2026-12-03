// Hayes Meekins

const express = require("express");
const { body } = require("express-validator");
const requireAuth = require("../middleware/requireAuth");

const {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist
} = require("../controllers/watchlistController");

const router = express.Router();

const watchlistValidation = [
    body("movie")
        .isMongoId()
        .withMessage("A valid movie ID is required")
];

router.get("/", requireAuth, getWatchlist);
router.post("/",requireAuth, watchlistValidation, addToWatchlist);
router.delete("/:movieId", requireAuth, removeFromWatchlist);

module.exports = router;
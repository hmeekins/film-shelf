// Hayes Meekins

const express = require("express");
const requireAuth = require("../middleware/requireAuth");
const { body } = require("express-validator");
const { 
    getReviews, 
    getReviewById,
    getReviewData, 
    createReview, 
    updateReview, 
    deleteReview 
} = require("../controllers/reviewController.js");

const router = express.Router();

const reviewValidationRules = [
    body("movie").isMongoId(),
    body("rating").isInt({ min: 1, max: 5 }),
    body("comment")
        .isString()
        .trim()
        .notEmpty()
        .isLength({ max: 1000 })
        .not()
        .matches(/[<>]/)
];

const updateReviewValidationRules = [
    body("rating").isInt({ min: 1, max: 5 }),
    body("comment")
        .isString()
        .trim()
        .notEmpty()
        .isLength({ max: 1000 })
        .not()
        .matches(/[<>]/)
];

router.get("/", getReviews);
router.get("/:id", getReviewById);
router.get("/tmdb/:tmdbId", getReviewData);
router.post("/", requireAuth, reviewValidationRules, createReview);
router.put("/:id", requireAuth, updateReviewValidationRules, updateReview);
router.delete("/:id", requireAuth, deleteReview);

module.exports = router;
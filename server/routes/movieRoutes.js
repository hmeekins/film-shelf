// Hayes Meekins

const express = require("express");
const requireAuth = require("../middleware/requireAuth");
const router = express.Router();

const { 
    getMovies, 
    getMyMovies,
    getMovieById, 
    createMovie
} = require("../controllers/movieController.js");

const { body } = require("express-validator");

const validateMovie = [
    body("tmdbId").isInt({ min: 1 })
];

router.get("/", getMovies);
router.get("/my-movies", requireAuth, getMyMovies);
router.get("/:id", getMovieById);
router.post("/", requireAuth, validateMovie, createMovie);

module.exports = router;
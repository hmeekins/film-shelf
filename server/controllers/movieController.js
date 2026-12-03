// Hayes Meekins

const Movie = require("../models/Movie");
const Review = require("../models/Review");
const Watchlist = require("../models/Watchlist");
const { getTmdbMovie } = require("../services/tmdbService");
const { validationResult } = require("express-validator");

async function getMovies(req, res, next) {
    try {
        const movies = await Movie.find();
        res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
}

async function getMyMovies(req, res, next) {
    try {
        const reviews = await Review.find({
            user: req.session.userId
        })
            .populate("movie")
            .sort({ createdAt: -1 });

        const movies = reviews
            .map(review => review.movie)
            .filter(movie => movie !== null);

        res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
}

async function getMovieById(req, res, next) {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }

        res.status(200).json(movie);
    } catch (error) {
        next(error);
    }
}

async function createMovie(req, res, next) {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const tmdbId = Number(req.body.tmdbId);

        const existingMovie = await Movie.findOne({ tmdbId });

        if (existingMovie) {
            return res.status(200).json(existingMovie);
        }

        const tmdbMovie = await getTmdbMovie(tmdbId);

        const movie = await Movie.findOneAndUpdate(
            { tmdbId },
            { $setOnInsert: { 
                tmdbId,
                title: tmdbMovie.title,
                posterPath: tmdbMovie.posterPath,
            }},
            { 
                upsert: true, 
                new: true, 
                runValidators: true,
                includeResultMetadata: true
            }
        );
        
        const created = !movie.lastErrorObject.updatedExisting;

        res.status(created ? 201 : 200).json(movie.value);
    } catch (error) {
        next(error);
    }
}

async function deleteMovie(req, res, next) {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }

        await Review.deleteMany({ movie: movie._id });
        await Movie.findByIdAndDelete(movie._id);
        await Watchlist.deleteMany({ movie: movie._id });

        res.status(200).json({ message: "Movie deleted successfully" });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMovies,
    getMyMovies,
    getMovieById,
    createMovie,
    deleteMovie
};

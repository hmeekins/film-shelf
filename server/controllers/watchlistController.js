// Hayes Meekins

const Watchlist = require("../models/Watchlist");
const Movie = require("../models/Movie");
const { validationResult } = require("express-validator");

async function getWatchlist(req, res, next) {
    try {
        const entries = await Watchlist.find({
            user: req.session.userId
        })
            .populate("movie")
            .sort({ createdAt: -1 });

        const movies = entries
            .map(entry => entry.movie)
            .filter(movie => movie !== null);

        res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
}

async function addToWatchlist(req, res, next) {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        const { movie: movieId } = req.body;

        const movie = await Movie.findById(movieId);

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        const existingEntry = await Watchlist.findOne({
            user: req.session.userId,
            movie: movie._id
        });

        if (existingEntry) {
            return res.status(409).json({
                message: "Movie is already in your watchlist"
            });
        }

        const entry = await Watchlist.create({
            user: req.session.userId,
            movie: movie._id
        });

        res.status(201).json(entry);
    } catch (error) {
        next(error);
    }
}

async function removeFromWatchlist(req, res, next) {
    try {
        const entry = await Watchlist.findOneAndDelete({
            user: req.session.userId,
            movie: req.params.movieId
        });

        if (!entry) {
            return res.status(404).json({
                message: "Movie not found in your watchlist"
            });
        }

        res.status(200).json({
            message: "Movie removed from watchlist"
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist
};
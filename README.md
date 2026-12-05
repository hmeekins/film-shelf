# FilmShelf

FilmShelf is a full-stack movie review and collection platform built using the MERN stack. Users can discover movies, write reviews, manage a personal watchlist, and display their reviewed movies in a virtual DVD-style collection.

The application integrates with The Movie Database (TMDB) API to retrieve movie information, posters, and search results while using MongoDB to store user accounts, reviews, movie records, and watchlists.

## Images
<img width="1905" height="935" alt="film-shelf-home" src="https://github.com/user-attachments/assets/6d0f9baf-4d65-487f-ace1-28d4b1936b8f" />
<img width="1918" height="930" alt="film-shelf-watchlist" src="https://github.com/user-attachments/assets/0914184b-cc91-49f6-808b-077863993400" />
<img width="1902" height="940" alt="film-shelf-my-movies" src="https://github.com/user-attachments/assets/fce2df8e-80c4-425d-b137-c428d50d85f0" />
<img width="1895" height="935" alt="film-shelf-browse" src="https://github.com/user-attachments/assets/11830f98-ed3a-478d-832a-a9769fb018ef" />

## Features

- Browse popular movies and search for movies using the TMDB API.
- View movie details and community reviews.
- Create, edit, and delete personal movie reviews.
- View calculated average movie ratings.
- Add and remove movies from a personal watchlist.
- Display reviewed movies in a personalized DVD-style collection.
- Create an account and log in using session-based authentication.
- Upload and change profile pictures.
- Change account passwords and delete accounts.

## Technologies

### Frontend

- React
- React Router
- JavaScript
- CSS Modules
- Vite
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Express Session
- Express Validator
- bcrypt
- Multer

### External API

- The Movie Database (TMDB) API

## Database Structure

FilmShelf uses four related MongoDB collections:

| Collection | Description |
|---|---|
| Users | Stores account information, hashed passwords, and profile picture filenames. |
| Movies | Stores TMDB IDs, movie titles, poster paths, and aggregate review data. |
| Reviews | Stores ratings and comments with references to the user and movie. |
| Watchlists | Stores references connecting users to movies they want to watch. |

Movie information is retrieved from TMDB rather than duplicating the entire external movie database. Movies are added to the local database as needed when users interact with them.

Each user can submit one review per movie and add a movie to their watchlist once.

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account and connection string
- TMDB API read access token

### 1. Clone the Repository

```bash
git clone https://github.com/hmeekins/film-shelf.git
cd film-shelf
```

### 2. Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=3000
CLIENT_ORIGIN=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
TMDB_TOKEN=your_tmdb_api_read_access_token
SESSION_SECRET=your_session_secret
```

### 3. Install and Start the Backend

```bash
cd server
npm install
npm run dev
```

The backend runs at `http://localhost:3000`.

### 4. Install and Start the Frontend

Open a separate terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

### Optional: Seed the Database

To populate the database with sample movies, users, and reviews, run the following from the server directory:

```bash
npm run seed
```

**Warning:** The seed script clears existing user, movie, review, and watchlist records before inserting sample data. Only run it against a development database.

A sample account is available after seeding:

- Email: `filmfan@example.com`
- Password: `Password123`

## API Endpoints

### Movies

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/movies` | Retrieve stored movies. |
| GET | `/api/movies/my-movies` | Retrieve movies reviewed by the current user. |
| GET | `/api/movies/:id` | Retrieve a stored movie. |
| POST | `/api/movies` | Find or create a movie using its TMDB ID. |

### Reviews

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reviews` | Retrieve all reviews. |
| GET | `/api/reviews/:id` | Retrieve a specific review. |
| GET | `/api/reviews/tmdb/:tmdbId` | Retrieve movie reviews and aggregate ratings. |
| POST | `/api/reviews` | Create a review. |
| PUT | `/api/reviews/:id` | Update a review. |
| DELETE | `/api/reviews/:id` | Delete a review. |

### Watchlist

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/watchlist` | Retrieve the current user's watchlist. |
| POST | `/api/watchlist` | Add a movie to the watchlist. |
| DELETE | `/api/watchlist/:movieId` | Remove a movie from the watchlist. |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account. |
| POST | `/api/auth/login` | Log in to an account. |
| GET | `/api/auth/me` | Retrieve the current authenticated user. |
| POST | `/api/auth/logout` | End the current session. |
| POST | `/api/auth/profile-picture` | Upload a profile picture. |
| PUT | `/api/auth/password` | Change the current user's password. |
| DELETE | `/api/auth/account` | Delete the current user's account. |

### TMDB

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tmdb/movie/:tmdbId` | Retrieve movie details from TMDB. |
| GET | `/api/tmdb/popular` | Retrieve paginated popular movies. |
| GET | `/api/tmdb/search` | Search for movies with pagination. |

## Security and Validation

- Passwords are hashed using bcrypt before being stored.
- Authentication is managed using Express sessions and HTTP-only cookies.
- Protected routes require an authenticated user.
- Review ownership is verified before updates and deletions.
- Client-side and server-side validation are used to validate user input.
- Mongoose query sanitization helps prevent query injection.
- Review input validation and React's default text escaping help prevent cross-site scripting.
- Sensitive configuration values are stored in environment variables.

## File Uploads

FilmShelf uses Multer to allow users to upload profile pictures.

Uploads are restricted to JPEG, PNG, and WebP MIME types with a maximum file size of 2 MB. Multer generates a unique filename, which is stored on the user's document in MongoDB.

Uploaded images are served through Express static middleware. Previous profile pictures are removed when replaced, and profile pictures are removed when their associated accounts are deleted.

## Acknowledgments

FilmShelf was developed as a final project for SENG 465 at the University of North Carolina Wilmington.

Movie data and images are provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.

const movieController = require('../Controller/movie.controller');
const movieMiddleware = require('../middlewares/movie.middleware');
const authMiddleware = require('../middlewares/auth.middleware');

const routes = (app) => {
    //routes function takes express app object as parameter


    //CREATE
    app.post(
        '/mba/api/v1/movies',
        movieMiddleware.validateMovieCreateRequest,
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        movieController.createMovie
    );

    //DELETE
    app.delete(
        '/mba/api/v1/movies/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        movieController.deleteMovie
    );

    //READ
    app.get(
        '/mba/api/v1/movies/:id',
        movieController.getMovie
    );

    //UPDATE
    app.put(
        '/mba/api/v1/movies/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        movieController.updateMovie
    );

    //UPDATE
    app.patch(
        '/mba/api/v1/movies/:id',
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        movieController.updateMovie
    );

    //READ
    app.get(
        '/mba/api/v1/movies',
        movieController.getMovies
    );

}


module.exports = routes;
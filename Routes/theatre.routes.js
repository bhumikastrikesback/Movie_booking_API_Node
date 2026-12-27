const theatreController = require("../Controller/theatre.controller");
const theatreMiddleware = require("../middlewares/theatre.middleware");
const authMiddleware = require("../middlewares/auth.middleware");

const routes = (app) => {
    //CREATE
    app.post(
        "/mba/api/v1/theatres",
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theatreMiddleware.validateTheatreCreateRequest, 
        theatreController.create
    );

    app.get(
        "/mba/api/v1/theatres/:id",
         theatreController.getTheatre
    );

    app.get(
        "/mba/api/v1/theatres", 
        theatreController.getTheatres
    );
    //DELETE
    app.delete(
        "/mba/api/v1/theatres/:id",
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theatreController.destroy
    );
    //UPDATE
    app.patch(
        "/mba/api/v1/theates/:id/movies", 
        theatreMiddleware.validateUpdateMoviesRequest,
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theatreController.updateMovies
    );
    //UPDATE
    app.patch(
        "/mba/api/v1/theatres/:id",
        authMiddleware.isAuthenticated,
        authMiddleware.isAdminOrClient,
        theatreController.update
    );

    app.put(
        "/mba/api/v1/theatres/:id",
        theatreController.update
    );

    app.get(
        "/mba/api/v1/theatres/:id/movies", 
        theatreController.getMovies
    );

    app.get(
        "/mba/api/v1/theatres/:theatreId/movies/:movieId", 
        theatreController.checkMovie
    );
}

module.exports = routes;

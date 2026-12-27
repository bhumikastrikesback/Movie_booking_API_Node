const theatreService = require("../services/theatre.service");
const {successResponseBody, errorResponseBody} = require('../utils/responsebody');
const {STATUS} = require('../utils/constants');

const create = async(req, res) => {
    try {
        const response = await theatreService.createTheatre(req.body);
        successResponseBody.data = response;
        successResponseBody.message = "successfully created the theatre";
        return res.status(STATUS.CREATED).json(successResponseBody);
    } catch(error) {
        console.log(error);
        if(error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getTheatre = async(req, res) => {
    try {
        const response = await theatreService.getTheatre(req.params.id);
        if(response.err) {
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "sucessfully fetched the data of the theatre";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch(error) {
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getTheatres = async (req, res) => {
    try {
        const response = await theatreService.getAllTheatres(req.query);
        successResponseBody.data = response;
        successResponseBody.message = "successfully fetched all Theatres";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch(error) {
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const destroy = async(req, res) => {
    try {
        const response = await theatreService.deleteTheatre(req.params.id);
        if(response.err) {
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "successfully deleted the movie";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch(error) {
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const updateMovies = async(req, res) => {
    try {
        const response = await theatreService.updateMoviesInTheatres(
            req.params.id,
            req.body.movieIds,
            req.body.insert
        );
        if(response.err) {
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }

        successResponseBody.data = response;
        successResponseBody.message = "sucessfully updated movies in the theatre";
        return res.status(STATUS.OK).jason(successResponseBody);

    } catch(error) {
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const update = async (req, res) => {
    try {
      const response = await theatreService.updateTheatre(req.params.id, req.body);
  
      if (!response) {
        errorResponseBody.err = "No theatre found for the given ID";
        return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
      }
  
      if (response.err) {
        errorResponseBody.err = response.err;
        return res.status(response.code).json(errorResponseBody);
      }
  
      successResponseBody.data = response;
      successResponseBody.message = "Successfully updated the theatre";
      return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
      console.log(error);
      errorResponseBody.err = error;
      return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
  };
  const getMovies = async (req, res) => {
    try {
        const response = await theatreService.getMoviesInATheatre(req.params.id);
        if(response.err) {
            errorResponseBody.err = error;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "Successfully fetched the movies for the theatre";
        return res.status(STATUS.OK).json(successResponseBody);

    } catch (error) {
        console.error("Error in getMoviesInATheatre:", error);
      errorResponseBody.err = error;
      return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
  }

  const checkMovie = async (req, res) => {
    try {
        const response = await theatreService.checkMovieInATheatre(req.params.theatreId, req.params.MovieId);
        successResponseBody.message = "succesfully checked if the movie is running in theatre";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        errorResponseBody.data = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
  }

module.exports = {
    create,
    getTheatre,
    getTheatres,
    destroy,
    updateMovies,
    update,
    getMovies,
    checkMovie
}
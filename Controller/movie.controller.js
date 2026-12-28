const Movie = require('../models/movie.model');
const movieservice = require('../services/movie.service');
const {successResponseBody, errorResponseBody} = require('../utils/responsebody');
const {STATUS} = require('../utils/constants');

const createMovie = async (req, res) => {
    try {
        const response = await movieservice.createMovie(req.body);
        successResponseBody.data = response; 
        successResponseBody.message = "successfully created the movie";
    
        return res.status(STATUS.CREATED).json(successResponseBody);
    } catch(error) {
        if(error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
};

const deleteMovie = async (req, res) => {
    try {
        const response = await movieservice.deleteMovie(req.params.id);
        if(response.err) {
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response;
        successResponseBody.message = "successfully deleted the movie";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (err) {
        console.log(err);
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getMovie = async(req, res) => {
    try {
        const response = await movieservice.getMovieById(req.params.id);
        
        if(response.err) {
            errorResponseBody.err = response.err;
            return res.status(response.code).json(errorResponseBody);
        }

        successResponseBody.data = response;
        return res.status(STATUS.OK).json(successResponseBody); 
        
    } catch(err) {
        console.log(err);
        errorResponseBody.err = err;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody); 
    }
}

const updateMovie = async(req, res) =>{
    try {
        const response = await movieservice.updateMovie(req.params.id, req.body);
        sucessResponseBody.data = response;
        if(response.err) {
            errorResponseBody.err = response.err;
            errorResponseBody.message = "The updates we are trying to apply doesnt validate the schema";
            return res.status(response.code).json(errorResponseBody);
        }
        return res.status(STATUS.CREATED).json(successResponseBody);
    } catch(err) {
        console.log(err);
        errorResponseBody.err = err;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

const getMovies = async(req, res) => {
    try{
       const response = await movieservice.fetchMovies(req.query);
       if(response.err) {
        errorResponseBody.err = response.err;
        return res.status(response.code || STATUS.NOT_FOUND).json(errorResponseBody);
       }
       successResponseBody.data = response;
       return res.status(STATUS.OK).json(successResponseBody);
    } catch(error) {
        console.log(error);
        errorResponseBody.err = error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
}

module.exports = {
    createMovie,
    deleteMovie,
    updateMovie,
    getMovies,
    getMovie
}
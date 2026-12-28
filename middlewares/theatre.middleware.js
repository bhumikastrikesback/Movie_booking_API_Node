const { STATUS } = require("../utils/constants");
const {errorResponseBody} = require("../utils/responsebody");

const validateTheatreCreateRequest = async (req, res, next) => {

    //validate the name of the theatre
    if(!req.body.name) {
        errorResponseBody.err = "The name of the theatre is not present in request";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    } 

    //validate for the presence of pincode
    if(!req.body.pincode) {
        errorResponseBody.err = "The pincode of the theatre is not present in request";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    //validate for the presence of city
    if(!req.body.city) {
        errorResponseBody.err = "The city of theatre is not present";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    next();
}

const validateUpdateMoviesRequest = async(req, res, next) => {
    //validation of insert parameter
    if(!req.body.insert) {
        errorResponseBody.message = "The insert parameter is missing in the request";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    //validation of movie parameter
    if(!req.body.movieIds) {
        errorResponseBody.message = "The movieIds parameter is missing in the request";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    //vaidation of theatreId paramter
    if(!req.body.theatreId) {
        errorResponseBody.message = "The theatre id is not present in the request";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    //validate if movieIds is array or not
    if(!req.body.movieIds instanceof Array) {
        errorResponseBody.message = "expected array of movies but found something else";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }
    //validate if movies Ids is empty or not
    if(req.body.movieIds.length == 0) {
        errorResponseBody.message = "no movies present in the array provided";
        return res.status(STATUS.BAD_REQUEST).json(errorResponseBody);
    }

    //everything is fine
    next();
}

module.exports = {
    validateTheatreCreateRequest,
    validateUpdateMoviesRequest
}
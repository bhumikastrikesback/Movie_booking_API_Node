const { model, STATES } = require("mongoose");
const Theatre = require("../models/theatre.model");
const Movie = require("../models/movie.model");
const { STATUS } = require("../utils/constants");

/*
    params data => object containing details of the theatre to be created
    returns => object with the new theatre details
*/ 

const createTheatre = async(data) => {
    try {
        const response = await Theatre.create(data);
        return response;
    } catch(error) {
        if(error.name == "ValidationError") {
            let err = {};
            Object.keys(error.errors).forEach((key) => {
                err[key] = error.errors[key].message;
            });
            throw {err: err, code: STATUS.UNPROCESSABLE_ENTITY};
        }
        console.log(error);
        throw err;
    }
    
}
 

const getTheatre = async (id) => {
    try {
        const response = await Theatre.findById(id);
        if(! response) {
            return {
                err: "No theatre found for the given id",
                code: STATUS.NOT_FOUND
            }
        }
        return response;
    } catch(error) {
        console.log(error);
        throw error;
    }
}

const getAllTheatres = async (data) => {
    try {
        let query = {};
        let pagination = {};
        if(data && data.city) {
            //this checka if city is present in query params or Not
            query.city = data.city;
        } 
        if(data && data.pincode) {
            //this checks if pincode is present in query params or not
            query.pincode = data.pincode;
        }
        if(data && data.name) {
            query.name = data.name;
        }
        if(data && data.movieId) {
            query.movies = {$all: data.movieId};
        }
        if(data && data.limit) {
            pagination.limit = data.limit;
        }
        if (data && data.skip) {
            let perPage;
            if (data.perPage) {
              perPage = data.perPage;
            } else {
              perPage = 3;
            }
            pagination.skip = data.skip * perPage;
          }
        const response = await Theatre.find(query,{}, pagination);
        return response;
    } catch(error) {
        console.log(error);
        throw error;
    }
}

/*
    param id => the unique id using which we can identify the theatres to be deleted
    returns => deleted theatre object
*/ 

const deleteTheatre = async(id) => {
    try {
        const response = await Theatre.findByIdAndDelete(id);
        if(!response) {
            return {
                err: "no record of theatre",
                code: STATUS.NOT_FOUND
            }
        }
        return response;
    } catch(error) {
        console.log(error);
        throw error;
    }
}

// params => theatreId --> unique id of the theatre which we want to update
// params => movieId --> array of movie ids which are expected to be updated in theatre
// params => insert --> boolean which tells whether to insert a movie or remove them
// returns => updated theatre object
const updateMoviesInTheatres = async (theatreId, movieIds, insert) => {
    try {
        if(insert) {
            // we need to add movies
            await Theatre.updateOne(
                {_id: theatreId},
                {$addToSet: {movies: {$each: movieIds}}}
            );
        } else {
            // we need to remove movies
            await Theatre.updateOne(
                {_id: theatreId},
                {$pull: {movies: {in: movieIds}}}
            );
        }

        const theatre = await Theatre.findById(theatreId);
        return theatre.populate('movies');

    } catch(error) {
        if(error.name == "TypeError") {
            return {
                code: STATUS.NOT_FOUND,
                err: "no theatre found for the given id"
            }
        }
        console.log(error);
        throw error;
    }
}

const updateTheatre = async (id, data) => {
    try {
      const response = await Theatre.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
      });
      return response;
    } catch (error) {
      if (error.name == 'ValidationError') {
        let err = {};
        Object.keys(error.errors).forEach((key) => {
          err[key] = error.errors[key].message;
        });
        return { err: err, code: STATUS.UNPROCESSABLE_ENTITY };
      }
      throw error;
    }
  }

  const getMoviesInATheatre = async(id) => {
    try {
        const theatre = await Theatre.findById(id, {name:1, movies:1, address:1}).populate('movies');
        if(!theatre) {
            return {
                err : "no theatre found with the given id",
                code : STATUS.NOT_FOUND
            }
        }
        return theatre;
    } catch(error) {
        console.log(error);
        throw error;
    }
  }

  const checkMovieInATheatre = async (theatreId, movieId) => {
    try {
        let response = await Theatre.findById(theatreId);
        if(!response) {
            return {
                err: "No such theatre found for the given id",
                code: STATUS.NOT_FOUND
            }
        }
        return response.movies.indexOf(movieId) != -1;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

module.exports = {
    createTheatre,
    getTheatre,
    getAllTheatres,
    deleteTheatre,
    updateMoviesInTheatres,
    updateTheatre,
    getMoviesInATheatre,
    checkMovieInATheatre
}
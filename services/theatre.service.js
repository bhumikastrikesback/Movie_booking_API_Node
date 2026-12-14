const { model } = require("mongoose");
const Theatre = require("../models/theatre.model");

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
            return {err: err, code: 422};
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
                code: 404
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
                code: 404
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
    const theatre = await Theatre.findById(theatreId);
    if(!theatre) {
        return {
            err: "no such theatre found for the id provided",
            code: 404
        }
    }
    if(insert) {
        // we need to add movies
        movieIds.forEach(movieId => {
            theatre.movies.push(movieId);
        });
    } else {
        // we need to remove movies
        let savedMovieIds = theatre.movies;
        movieIds.forEach(movieId => {
            savedMovieIds = savedMovieIds.filter(smi => smi == movieId);
        });
        theatre.movies = savedMovieIds;

        await theatre.save();
        return theatre;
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
        return { err: err, code: 422 };
      }
      throw error;
    }
  }
  

module.exports = {
    createTheatre,
    getTheatre,
    getAllTheatres,
    deleteTheatre,
    updateMoviesInTheatres,
    updateTheatre
}
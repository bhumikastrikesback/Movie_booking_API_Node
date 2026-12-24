const {errorResponseBody} = require('../utils/responsebody');

/*
    validator for user signUp
    req --> http request object
    res --> http respond object
    next --> next middleware
*/
const validateSignUpRequest = async(req, res, next) => {
    //validate name of the user
    if(!req.body.name) {
        errorResponseBody.err = "Name of the user not present in the request";
        return res.status(400).json(errorResponseBody);
    }
    //validate emai of the user
    if(!req.body.email) {
        errorResponseBody.err = "email of the user not present in the request";
        return res.status(400).json(errorResponseBody);
    }
    //validate password of the user
    if(!req.body.password) {
        errorResponseBody.err = "password of the user not present in the request";
        return res.status(400).json(errorResponseBody);
    }
    //request is valid
    next();
}

/*
    validator for user signIn request
    req --> http request object
    res --> http respond object
    next --> next validator
*/

const validateSignInRequest = async(req, res, next) => {
   // validate user email presence
   if(!req.body.email) {
        errorResponseBody.err = "No email provided for sign in";
        return res.status(400).json(errorResponseBody);
    }

    // validate user password presence
    if(!req.body.password) {
        errorResponseBody.err = "No password provided for sign in";
        return res.status(400).json(errorResponseBody);
    }

    // request is valid
    next();
}

module.exports = {
    validateSignUpRequest,
    validateSignInRequest
}
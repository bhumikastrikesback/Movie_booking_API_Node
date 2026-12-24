const {errorResponseBody} = require('../utils/responsebody');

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

module.exports = {
    validateSignUpRequest
}
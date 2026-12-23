const userService = require("../services/user.service");
const {successResponseBody, errorResponseBody} = require('../utils/responsebody');

const signUp = async(req, res) => {
    try {
        const response = await userService.createUser(req.body);
        successResponseBody.data = response;
        successResponseBody.message = "successfully resgistered the user";
        return res.status(201).json(successResponseBody);
    } catch(error) {
        console.error("Signup error:", error);
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

module.exports = {
    signUp
}
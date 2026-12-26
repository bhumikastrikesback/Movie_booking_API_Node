const jwt = require("jsonwebtoken");
const userService = require("../services/user.service");
const {successResponseBody, errorResponseBody} = require('../utils/responsebody');

const signUp = async(req, res) => {
    try {
        const response = await userService.createUser(req.body);
        successResponseBody.data = response;
        successResponseBody.message = "successfully resgistered the user";
        return res.status(201).json(successResponseBody);
    } catch(error) {
        console.log(error);
        if(error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

const signIn = async(req, res) => {
    try {
        const user = await userService.getUserByEmail(req.body.email);
        const isValidPassword = await user.isValidPassword(req.body.password);
        if(!isValidPassword) {
            throw {err: "invalid password for the given email", code: 401};
        }
        //genrate the token
        const token = jwt.sign({id: user.id, email: user.email}, process.env.AUTH_KEY, {expiresIn: '1h'});

        successResponseBody.message = "successfully logged in";
        successResponseBody.data = {
            email: user.email,
            role: user.userRole,
            status: user.userStatus,
            token: token
        };
        return res.status(200).json(successResponseBody);
    } catch(error) {
        console.log(error);
        if(error.err) {
            errorResponseBody.err = error;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

const resetPassword = async (req, res) => {
    try {
        const user = await userService.getUserById(req.user);
        const isOldPasswordCorrect = await user.isValidPassword(req.body.oldPassword);
        if (!isOldPasswordCorrect) {
            throw { err: "invalid password please enter the password again", code: 403 };
        }
        user.password = req.body.newPassword;
        await user.save();
        successResponseBody.data = { id: user._id, email: user.email };
        successResponseBody.message = "successfully updated the password for the given user";
        return res.status(200).json(successResponseBody);
    } catch (error) {
        console.log("Reset password error:", error);
        if (error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code || 400).json(errorResponseBody);
        }
        errorResponseBody.err = error.message || error;
        return res.status(500).json(errorResponseBody);
    }
};


module.exports = {
    signUp,
    signIn,
    resetPassword
}
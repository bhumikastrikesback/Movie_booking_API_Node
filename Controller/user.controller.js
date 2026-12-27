const userService = require("../services/user.service");
const {successResponseBody, errorResponseBody} = require('../utils/responsebody');
const {STATUS} = require('../utils/constants');

const update = async (req, res) => {
    try {
        const response = await userService.updateUserRoleOrStatus(req.body, req.params.id);
        successResponseBody.data = response;
        successResponseBody.message = "successfully updated the user";
        return res.status(STATUS.OK).json(successResponseBody);
    } catch (error) {
        console.log(error);
        if (error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code || STATUS.BAD_REQUEST).json(errorResponseBody);
        }
        errorResponseBody.err = error.message || error;
        return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
    }
};

module.exports = {
    update
};


const authController = require('../Controller/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const routes = (app) => {
    app.post('/mba/api/v1/auth/signUp', authMiddleware.validateSignUpRequest , authController.signUp);
    app.post('/mba/api/v1/auth/signIn', authMiddleware.validateSignInRequest ,authController.signIn);
}

module.exports = routes;

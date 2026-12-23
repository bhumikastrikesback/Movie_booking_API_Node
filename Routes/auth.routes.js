const authController = require('../Controller/auth.controller');

const routes = (app) => {
    app.post('/mba/api/v1/auth/signUp', authController.signUp);
}

module.exports = routes;

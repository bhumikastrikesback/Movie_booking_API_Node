const userController = require('../Controller/user.controller');

const routes = (app) => {
    app.patch('/mba/api/v1/user/:id', userController.update);
}

module.exports = routes;
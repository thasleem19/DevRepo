const express = require('express');
const router = express.Router();
const {Register,Login,DisplayUser} = require('../Controller/RegisterController')
const verifyUser = require('../helper')
router.post('/registeruser',Register);
router.get('/fetchuser',verifyUser,DisplayUser)
router.post('/login',Login)

module.exports = router


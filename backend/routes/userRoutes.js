const express = require("express")

const router = express.Router()

const {getAllUsers} = require('../controller/userController')

//get all products routes

router.get('/', getAllUsers)

module.exports = router
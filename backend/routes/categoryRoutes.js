const express = require("express")

const router = express.Router()

const {getAllCategories} = require('../controller/categoryController')

//get all products routes

router.get('/', getAllCategories)

module.exports = router
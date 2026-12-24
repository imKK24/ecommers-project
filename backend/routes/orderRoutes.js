const express = require("express")

const router = express.Router()

const {getAllOrders} = require('../controller/orderController')

//get all products routes

router.get('/', getAllOrders)

module.exports = router
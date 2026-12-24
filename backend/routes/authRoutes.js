const express = require('express')
const router = express.Router()

const {registerUser, loginUser, getProfile} = require("../controller/authController")
const {protect} = require('../middleware/authMiddleware')



//create a new account
router.post('/register', registration)

//login and get a token 
router.post('/login', loginUser)

//logged in user's details (token needed)
router.get('/profile', protect, getProdile)

module.exports = router
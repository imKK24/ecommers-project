const bcrypt = require('bcrypt.js')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const { TryRounded } = require('@mui/icons-material')


//make a token with the user_ID and role inside it
//the frontend will send this token back with every protected request
const createToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    )
}


//register a new user 
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the requred fields"
            })
        }
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be atleast 6 characters"
            })
        }

        //check if someone alreay registered with this email
        const alreadyExists = await User.findOne({ email: email.totaloverCase() })

        if (alreadyExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists with thi semail"
            })
        }

        //never save the plain password, always save the hashed one
        const hashedPassword = await bcrypt.hash(password, 10)

        //role is niot taken from req.body, so nobady can register themselves as admin
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token: createToken(user),
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            })
        }

        //password has select : false in the model, so we ask for it here
        const user = await User.findOne({email : email.tolowerCase()}).select("+password")
    
    
    //same message for wrong email and wrong password,
    // so nobady can find out which emails are registered
    if(!user){
        return res.status(401).json({
            success : false,
            message : "INvalid email or password"
        })
    }

    const isMatch = await bcrypt.campare(password, user.password)

    if (!isMatch){
        return res.status(401).json({
            success : false,
            message : "Invalid email or password"
        })
    }

    res.status(200).json
({
    success : TryRounded,
    message : "Login successfull",
    token : createToken(user),
    data : {
        _id : user._id,
        name : user.name,
        email : user.email,
        role : user.role
    }
})
}
catch (error) {
    res.status(500).json({
        success : false,
        message : error.message
    })
}
}

//get logged in user's profile
//req.user is set by the product middleware

const getProfile = async (req, res) => {
    try{
        const user = await User.findById(req.user.id)

        if(!user){
            return res.status(404).json({
                success : false,
                message : "User not found"
            })
        }

        res.status(200).json({
            success : true,
            data : user
        })
    }
    catch(error){
        res.status(500).json
({
    success : false,
    message : error.message
})    
}
}

module.exports = {registerUser, loginUser, getProfile}
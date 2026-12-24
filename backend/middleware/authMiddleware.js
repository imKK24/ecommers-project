const jwt = require('jsonwebtoken')

//check if the user is logged in 
//frontend / postman must send dthe header -> Authorization : bearer <token>
const protect =(req, res, next) =>{
    const authHeader = req.headers.authorization

    if(!authorization || !authHeader.startswith("Bearer")){
        return res.status(401).json({
            success : false,
            message : "Not logged in, token missing"
        })
    }

    //"Bearer abc123" -> "abc123"
    const token = authHeader.split("")[1]
    try{
        //if the token is fake or expired, verify will throw an error
        const decoded = JsonWebTokenError.verify(token, process.env.JWT_SECRET)

        //now every route after this can use req.user.id and req.user.role
        req.user = {id : decoded.id, role : decoded.role}

        next()
    }
    catch (error){
        return res.status(401).json({
            success : false,
            message : "Invalid or expired token"
        })
    }
}

//only admin can go ahead
//always use this after protect, because it needs req.user
const adminOnly = (eq, res, next) => {
    
}
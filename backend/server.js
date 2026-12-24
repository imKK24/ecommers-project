const express = require("express")
const cors = require("cors")
require("dotenv").config()
const connectDB = require("./config/db")

const productRoutes = require('./routes/productRoutes')
require("./models/Category")

const userRoutes = require('./routes/userRoutes')
require('./models/User')

const categoryRoutes = require('./routes/categoryRoutes')
require('./models/Category')

const orderRoutes = require('./routes/orderRoutes')
require('./models/Order')

const authRoutes = require('./routes/authRoutes')
//setup the server
const app = express()

//app will use these 2 inbuilt middlewares
app.use(cors())
app.use(express.json())

app.use('/api/products', productRoutes)
app.use('/api/users', userRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/orders', orderRoutes)
app.use("/api/auth", authRoutes)

const startServer = async () => {
    await connectDB()
    
    app.listen(process.env.PORT, () => {
        console.log("Server is running......")
    })
}

startServer()
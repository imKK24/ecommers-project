const Product = require("../models/Product")

//Get all products

const getAllProducts = async(req, res) => {
    try{
        const products = await Product.find()
        .populate("category", "name")
        .sort({createdAt : -1})

        res.status(200).json(
            {
                success : true,
                count : products.length,
                data : products
            }
        )
    }
    catch(error){
        res.status(500).json(
            {
                success : false,
                message : error.message
            }
        )
    }
}

module.exports = {getAllProducts}
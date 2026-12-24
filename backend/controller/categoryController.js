const Category = require('../models/Category')

//get all categorys

const getAllCategories = async(req, res) => {
    try{
        const categories = await Category.find()
        .sort({createdAt : -1})

        res.status(200).json(
            {
                success : true,
                count : categories.length,
                data : categories
            }
        )
    }
    catch(error){
        res.status(500).json(
            {
                success : false,
                message: error.message
            }
        )
    }
}

module.exports = {getAllCategories}
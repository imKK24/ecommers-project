const mongoose = require('mongoose')

const OrderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        products: [
            {
                productID: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true
                },

                name: String,

                quantity: {
                    type: Number,
                    required: true,
                    min: 0
                },

                price: {
                    type: Number,
                    required: true,
                    min: 0
                }
            }
        ],

        totalAmount: {
            type: Number,
            required: true,
            min: 0     
        },

        paymentStatus: {
            type: String,
            enum: ["placed", "packaging", "shipped", "delivered", "cancelled"],
            default: "placed"
        }
    },

{timestamps: true}

)

const Order = mongoose.model("Order", OrderSchema)

module.exports = Order
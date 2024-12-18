const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const addtocartSchema = new Schema({

        user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        
    },
    products: [
        {
            bullId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Bull',
                required: true,
            },
            offer:{
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Offer',
        
            },
            quantity: {
                type: Number,
                default: 1,
            },
        },
    ],  
})
module.exports=mongoose.model('Addtocart',addtocartSchema)
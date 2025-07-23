const mongoose = require('mongoose');

// Custom Validator for unique hotel name
const uniqueHotelName = async function (value) {
    const existingHotel = await mongoose.model('Hotel').findOne({ name: value });
    if (existingHotel) {
        throw new Error('Hotel name must be unique');
    }
};

// Hotel Schema definition
const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Hotel name is required'],
        minlength: [3, 'Hotel name must be at least 3 characters long'],
        validate: {
            validator: uniqueHotelName, // Custom validation for unique hotel name
            message: 'Hotel name must be unique'
        }
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        minlength: [3, 'Location must be at least 3 characters long']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price must be a positive number'],
        validate: {
            // Custom validation for price (example: price must be greater than $50)
            validator: function (value) {
                return value >= 50;  // Custom logic: price must be >= 50
            },
            message: 'Price must be at least $50'
        }
    },
    rooms: {
        type: Number,
        required: [true, 'Number of rooms is required'],
        min: [1, 'There must be at least one room']
    }
}, { timestamps: true });  // This adds createdAt and updatedAt fields

// Create a Mongoose model based on the schema
const Hotel = mongoose.model('Hotel', hotelSchema);

module.exports = Hotel;

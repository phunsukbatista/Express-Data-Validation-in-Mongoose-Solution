const Hotel = require('../models/hotel');

// Create a new hotel
const createHotel = async (req, res) => {
    try {
        const { name, location, price, rooms } = req.body;

        const hotel = new Hotel({ name, location, price, rooms });

        // Save the hotel to the database
        await hotel.save();

        res.status(201).json({ message: 'Hotel successfully added!', hotel });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get all hotels
const getAllHotels = async (req, res) => {
    try {
        const hotels = await Hotel.find();
        res.status(200).json(hotels);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get a hotel by ID
const getHotelById = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.hotelId);
        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }
        res.status(200).json(hotel);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a hotel by ID
const deleteHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findByIdAndDelete(req.params.hotelId);
        if (!hotel) {
            return res.status(404).json({ message: 'Hotel not found' });
        }
        res.status(200).json({ message: 'Hotel deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    createHotel,
    getAllHotels,
    getHotelById,
    deleteHotel
};

const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');

// POST: Create a new hotel
router.post('/hotels', hotelController.createHotel);

// GET: Retrieve all hotels
router.get('/hotels', hotelController.getAllHotels);

// GET: Retrieve a single hotel by ID
router.get('/hotels/:hotelId', hotelController.getHotelById);

// DELETE: Delete a hotel by ID
router.delete('/hotels/:hotelId', hotelController.deleteHotel);

module.exports = router;

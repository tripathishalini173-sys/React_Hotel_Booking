import Booking from '../models/Booking.js';

// ➕ Create a new booking
export const createBooking = async (req, res) => {
  try {
    const { name, email, roomType, checkIn, checkOut } = req.body;
    console.log(name,email,roomType,checkIn,checkOut)

    const booking = await Booking.create({
      name,
      email,
      roomType,
      checkIn,
      checkOut,
    });

    res.status(201).json({
      message: '✅ Booking created successfully',
      booking,
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ message: '❌ Failed to create booking', error });
  }
};

// 📋 Get all bookings
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll();
    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: '❌ Failed to fetch bookings', error });
  }
};

// 🔍 Get a single booking by ID
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: '❌ Booking not found' });
    }

    res.status(200).json(booking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ message: '❌ Failed to fetch booking', error });
  }
};

// ✏️ Update a booking
export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: '❌ Booking not found' });
    }

    const { name, email, roomType, checkIn, checkOut } = req.body;

    await booking.update({
      name,
      email,
      roomType,
      checkIn,
      checkOut,
    });

    res.status(200).json({
      message: '✅ Booking updated successfully',
      booking,
    });
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({ message: '❌ Failed to update booking', error });
  }
};

// 🗑️ Delete a booking
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: '❌ Booking not found' });
    }

    await booking.destroy();
    res.status(200).json({ message: '🗑️ Booking deleted successfully' });
  } catch (error) {
    console.error('Error deleting booking:', error);
    res.status(500).json({ message: '❌ Failed to delete booking', error });
  }
};

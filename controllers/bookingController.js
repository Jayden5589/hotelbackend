import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

// GET BOOKINGS
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate("userId", "name email")
      .populate("roomId", "name category amount image persons")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD BOOKING
export const addBooking = async (req, res) => {
  const { userId, roomId, checkIn, checkOut, totalPrice: reqPrice, paymentMethod } = req.body;

  try {
    // Check overlap with existing approved bookings
    const approvedBookings = await Booking.find({ roomId, status: "approved" });
    
    const isOverlapping = approvedBookings.some((b) => {
      return (
        new Date(checkIn) < new Date(b.checkOut) &&
        new Date(checkOut) > new Date(b.checkIn)
      );
    });

    if (isOverlapping) {
      return res.status(400).json({
        message: "Room is already booked for the selected dates.",
      });
    }

    let calculatedPrice = reqPrice;
    if (!calculatedPrice) {
      const room = await Room.findById(roomId);
      if (room) {
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
        calculatedPrice = room.amount * nights;
      }
    }

    const newBooking = new Booking({
      userId,
      roomId,
      checkIn,
      checkOut,
      totalPrice: calculatedPrice || 0,
      status: "pending",
      payment: "pending",
      paymentMethod: paymentMethod || "Credit Card",
    });

    const savedBooking = await newBooking.save();
    const populated = await Booking.findById(savedBooking._id)
      .populate("userId", "name email")
      .populate("roomId", "name category amount image persons");

    res.status(201).json(populated || savedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE BOOKING STATUS
export const updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const booking = await Booking.findById(id);

    if (booking) {
      booking.status = status;
      const updatedBooking = await booking.save();
      const populated = await Booking.findById(updatedBooking._id)
        .populate("userId", "name email")
        .populate("roomId", "name category amount image persons");
      res.json(populated || updatedBooking);
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE PAYMENT STATUS / PROCESS PAYMENT
export const updatePaymentStatus = async (req, res) => {
  const { id } = req.params;
  const { payment, paymentMethod } = req.body;

  try {
    const booking = await Booking.findById(id);

    if (booking) {
      booking.payment = payment || "paid";
      if (paymentMethod) booking.paymentMethod = paymentMethod;
      const updatedBooking = await booking.save();
      const populated = await Booking.findById(updatedBooking._id)
        .populate("userId", "name email")
        .populate("roomId", "name category amount image persons");
      res.json(populated || updatedBooking);
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE BOOKING
export const deleteBooking = async (req, res) => {
  const { id } = req.params;

  try {
    const booking = await Booking.findById(id);

    if (booking) {
      await Booking.deleteOne({ _id: id });
      res.json({ message: "Booking deleted successfully" });
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

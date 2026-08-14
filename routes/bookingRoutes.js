import express from "express";
import {
  getBookings,
  addBooking,
  updateBookingStatus,
  updatePaymentStatus,
  deleteBooking,
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/", getBookings);
router.post("/", addBooking);
router.put("/:id/status", updateBookingStatus);
router.put("/:id/payment", updatePaymentStatus);
router.put("/:id/pay", updatePaymentStatus);
router.delete("/:id", deleteBooking);

export default router;

import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },
    checkIn: { type: String, required: true },
    checkOut: { type: String, required: true },
    totalPrice: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["pending", "approved", "declined", "cancelled"],
      default: "pending",
    },
    payment: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
    paymentMethod: { type: String, default: "Credit Card" },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        ret.id = ret._id.toString();
        return ret;
      },
    },
    toObject: { virtuals: true },
  }
);

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;

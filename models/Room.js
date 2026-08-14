import mongoose from 'mongoose';

const RoomSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true
        },
        category: {
            type: String,
            required: true
        },
        amount: {
            type: Number,
            required: true
        },
        persons: {
            type: Number,
            required: true
        },
        image: {
            type: String,
            required: true
        },
        available: {
            type: Boolean,
            required: true,
            default: true
        },
        description: {
            type: String,
            default: "Experience modern luxury and supreme comfort with our premium amenities and breathtaking views."
        },
        amenities: {
            type: [String],
            default: ["Free Wi-Fi", "Air Conditioning", "King Bed", "Room Service", "HD Smart TV", "Luxury Bathroom"]
        }
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: function (doc, ret) {
                ret.id = ret._id.toString();
                return ret;
            }
        },
        toObject: { virtuals: true }
    }
);

const Room = mongoose.model("Room", RoomSchema);
export default Room;
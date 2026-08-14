import Room from "../models/Room.js";

// GET ROOMS
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({}).sort({ createdAt: -1 });
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD ROOM
export const addRoom = async (req, res) => {
  const { name, category, amount, persons, image, available, description, amenities } = req.body;

  try {
    const newRoom = new Room({
      name,
      category,
      amount: Number(amount),
      persons: Number(persons),
      image,
      available: available !== undefined ? available : true,
      description: description || undefined,
      amenities: Array.isArray(amenities) ? amenities : undefined,
    });

    const savedRoom = await newRoom.save();
    res.status(201).json(savedRoom);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE ROOM
export const updateRoom = async (req, res) => {
  const { id } = req.params;
  const { name, category, amount, persons, image, available, description, amenities } = req.body;

  try {
    const room = await Room.findById(id);

    if (room) {
      room.name = name !== undefined ? name : room.name;
      room.category = category !== undefined ? category : room.category;
      room.amount = amount !== undefined ? Number(amount) : room.amount;
      room.persons = persons !== undefined ? Number(persons) : room.persons;
      room.image = image !== undefined ? image : room.image;
      room.available = available !== undefined ? available : room.available;
      if (description !== undefined) room.description = description;
      if (amenities !== undefined) room.amenities = Array.isArray(amenities) ? amenities : room.amenities;

      const updatedRoom = await room.save();
      res.json(updatedRoom);
    } else {
      res.status(404).json({ message: "Room not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE ROOM
export const deleteRoom = async (req, res) => {
  const { id } = req.params;

  try {
    const room = await Room.findById(id);

    if (room) {
      await Room.deleteOne({ _id: id });
      res.json({ message: "Room removed successfully" });
    } else {
      res.status(404).json({ message: "Room not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
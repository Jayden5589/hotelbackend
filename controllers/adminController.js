import Admin from "../models/Admin.js";

export const getAdmin = async (req, res) => {
    try {
        let admin = await Admin.findOne();
        if (!admin) {
            admin = new Admin({
                username: "admin",
                password: "admin123",
                name: "Super Admin"
            });
            await admin.save();
        }
        res.json(admin);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//ADMIN LOGIN
export const adminLogin = async (req, res) => {
    const { username, password } = req.body;

    try {
        const admin = await Admin.findOne({ username, password });

        if (admin) {
            res.json({ name: admin.name });
        } else {
            res.status(400).json({ message: "Invalid admin login details" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//UPDATE ADMIN
export const updateAdmin = async (req, res) => {
    const { username, password, name } = req.body;

    try {
        let admin = await Admin.findOne(); // added await

        if (admin) {
            admin.username = username != undefined ? username : admin.username;
            admin.password = password != undefined ? password : admin.password; 
            admin.name = name == undefined ? admin.name : name;

            const updatedAdmin = await admin.save();
            res.json(updatedAdmin);
        } else {
            const newAdmin = new Admin({ username, password, name });
            const savedAdmin = await newAdmin.save();
            res.json(savedAdmin);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
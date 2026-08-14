import express from "express";
import { adminLogin, getAdmin, updateAdmin } from "../controllers/adminController.js";
const router = express.Router();

router.get('/',getAdmin);
router.post('/login', adminLogin)
router.put('/', updateAdmin)

export default router;
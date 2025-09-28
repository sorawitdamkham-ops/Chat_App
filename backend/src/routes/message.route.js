import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js"
import { getUsersForSidebar, getMessages, sendMessage } from "../controllers/message.controller.js";

const router = express.Router();
//getUsersForSidebar หมายถึง แถบทางด้ายซ้ายมือของแชทไว้สามารถเลือกคู่สนทนา
router.get("/users", protectRoute, getUsersForSidebar)
router.get("/:id", protectRoute, getMessages);
router.post("/send/:id", protectRoute, sendMessage);


export default router;
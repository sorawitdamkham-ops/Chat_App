//คาดว่าไฟล์นี้เป็นไฟล์สำคัญที่ทำหน้าที่ในการเชื่อมต่อกับ Server (ในการทดลองใน Postman)
import express from "express";
import { login, logout, signup, updateProfile, checkAuth } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

//เราเขียนฟังก์ชันการทำงาน(signip, login, logout)แยกไว้ที่ ./controllers/auth.controller.js และทำการเรียกใช้เอา
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
//เอาไว้อัพเดทโปรไฟล์โดยเฉพาะ ไม่สามารถอัพเดทอีเมลหรือรหัสผ่านได้
//ทำกระบวนการในฟังก์ชัน protectRoute ให้เสร็จก่อน(ตรวจสอบ trycatch ผ่านเรียบร้อย)แล้วค่อยทำ updateProfile
router.put("/update-profile", protectRoute, updateProfile)

router.get("/check", protectRoute, checkAuth)

export default router;


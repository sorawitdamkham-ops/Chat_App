//ส่วนที่ติดต่อกับ database 
import mongoose from "mongoose";

export const connectDB = async () => {
    //ใช้ try catch เพื่อตรวจสอบว่า database ถูกเชื่อมต่อได้อย่างถูกต้องหรือไม่
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`)
    } catch (error) {
        console.log("MongoDB connection error:", error);
    }

}
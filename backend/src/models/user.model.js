import mongoose from "mongoose";

//เป็นการกำหนดว่าข้อมูลของ user แต่ละคนประกอบไปด้วยอะไรบ้าง
const userSchema = new mongoose.Schema(
    {
        // required: true คือจำเป็นต้องกรอกเท่านั้น
        // unique: true คือห้ามซ้ำกับ user คนอื่น(เป็นเอกลักษณ์)
        email: {
            type: String,
            required: true,
            unique: true
        },
        fullName: {
            type: String,
            required: true
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        },
        //หากไม่ตั้งรูปโปรไฟล์ จะใช้รูป default
        profilePic: {
            type: String,
            default: "",
        }
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema)

//เมื่อจะทำการ export ไปใช้กับไฟล์อื่น ต้องใช้ชื่อ "User" เพื่อกล่าวถึง
export default User;
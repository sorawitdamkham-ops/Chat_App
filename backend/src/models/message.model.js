import mongoose from "mongoose";

//กำหนดว่าการส่งข้อความจำเป็นต้องมีอะไรบ้าง
const messageSchema = new mongoose.Schema(
    {
        senderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,

        },
        receiverId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,

        },
        //text, image ไม่จำเป็นต้องมี required: true เพราะบางครั้งเราไม่ได้ส่งทั้งสองอย่างพร้อมกัน 
        text: {
            type: String,
        },
        image: {
            type: String,
        },


    },
    { timestamps: true} //บอกเวลาในการส่งข้อความ

);

const Message = mongoose.model("Message", messageSchema);

export default Message;
import { generateToken } from "../lib/utils.js";
import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import cloudinary from "../lib/cloudinary.js";

export const signup = async (req, res) => {
    const { fullName, email, password } = req.body
    try {

        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }
        //ตรวจสอบตั้ง password น้อยกว่า6ตัวหรือไม่
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters." });

        }
        //หากสามารถหา email ที่กรอกเจอ แปลว่า email นั้นถูกใช้งานอยู่แล้ว ขึ้นข้อความเตือน
        const user = await User.findOne({ email })
        if (user) return res.status(400).json({ message: "Email already exists." })

        const salt = await bcrypt.genSalt(10)
        //แปลง password เป็นรูปแบบอื่น ไม่ให้สามารถอ่านได้
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            fullName,
            email,
            //fullName, email เราเก็บตรงๆ แต่ password ต้องแปลงก่อนแล้วค่อยเก็บ(เพื่อความปลอดภัย)
            password: hashedPassword
        })

        if (newUser) {
            //generate jwt token here(มาตรฐานสำหรับการส่งข้อมูลอย่างปลอดภัยระหว่าง client และ server)
            await newUser.save();
            generateToken(newUser._id, res)

            res.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic,
                createdAt: newUser.createdAt,
            })

        } else {
            res.status(400).json({ message: "Invalid user data." })

        }




    } catch (error) {
        console.log("Error in signup controller.", error.message);
        res.status(500).json({ message: "Internal Server Error." })
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body
    //ใช้ trycatch ในการตรวจสอบว่า login เข้ามาถูกต้องหรือไม่
    try {
        //ทำการหา email และ password ว่ามีเก็บไว้ใน database(mongodb)หรือไม่
        const user = await User.findOne({ email })
        //หากหาไม่พบ จะขึ้นข้อความเตือน
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" })
        }
        //ตรวจสอบว่ารหัสผ่านถูกต้องหรือไม่
        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        //กรณีรหัสผ่านถูกต้องแล้ว
        generateToken(user._id, res)

       

        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic,
            createdAt: user.createdAt,
        })


    } catch (error) {
        console.log("Error in login controller", error.message);
        return res.status(500).json({ message: "Internal server error." })

    }
};
export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 });
        res.status(200).json({ message: "Logged out successfully." })
    } catch (error) {
        console.log("Error in logout controller", error.message);
        return res.status(500).json({ message: "Internal server error." })

    }
};
//โค้ดส่วนของการใส่รูปภาพโปรไฟล์ โดยมีการใช้ cloudinary(ต้องทำการ login ก่อนใน google)
export const updateProfile = async (req, res) => {
    try {
        const { profilePic } = req.body;
        const userId = req.user._id;

        if (!profilePic) {
            return res.status(401).json({ message: "Profile pic is require." });
        }

        const uploadResponse = await cloudinary.uploader.upload(profilePic);
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { profilePic: uploadResponse.secure_url },
            { new: true }
        );

        res.status(200).json(updatedUser);

    } catch (error) {
        console.log("error in update profile:", error);
        res.status(500).json({ message: "Internal server error." });


    }
};

export const checkAuth = (req, res) => {
    try {

        res.status(200).json(req.user);



    } catch (error) {

        console.log("Error in checkAuth controller.", error.message);
        res.status(500).json({ message: "Internal Server Error." })
    }
}




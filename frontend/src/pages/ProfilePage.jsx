import { useAuthStore } from "../store/useAuthStore"
import { Camera, Mail, User } from "lucide-react";
import { useState } from "react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  // state สำหรับเก็บรูปที่ผู้ใช้เลือก
  const [selectedImg, setSelectedImg] = useState(null);
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    //หากไฟล์รูปภาพว่าเปล่า ก็ return ฟังก์ชัน ไม่มีอะไรเกิดขึ้น
    if(!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);
    
    //แปลงรูปภาพที่ user เลือกเป็นโปรไฟล์ใหม่เป็นภาพ 64 bit (ไม่สามารถใช่รูปที่ใหญ่เกินไปไดเ)
    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      //รูปโปรไฟล์จะเก็บไว้ใน database โดยจะเก็บเป็น url ที่ดึงมาจาก cloudinary 
      await updateProfile({ profilePic: base64Image });
    }

  }


  return (
    <div className="h-screen pt-20">
      <div className="max-w-2xl mx-auto p-4 py-8">
        <div className="bg-base-300 rounded-xl p-6 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold ">Profile</h1>
            <p className="mt-2">Your profile information</p>
          </div>

          {/* avatar file upload */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                // avatar.png (รูปโปรไฟล์ defalt) ถูกเก็บไว้ที่โฟลเดอร์ public
                // เป็นเงื่อนไขการแสดงรูปโปรไฟล์ว่าจะโชว์อันไหน 
                src={selectedImg || authUser.profilePic || "/avatar.png"}
                alt="Profile"
                className="size-32 rounded-full object-cover border-4 "
              />
              <label
                htmlFor="avatar-upload"
                className={`
                  absolute bottom-0 right-0 
                  bg-base-content hover:scale-105
                  p-2 rounded-full cursor-pointer 
                  transition-all duration-200
                  ${isUpdatingProfile ? "animate-pulse pointer-events-none" : ""}
                `}
              >
                <Camera className="w-5 h-5 text-base-200" />
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUpdatingProfile}
                />
              </label>
            </div>
            <p className="text-sm text-zinc-400">
              {isUpdatingProfile ? "Uploading..." : "Click the camera icon to update your photo"}
            </p>
          </div>
          {/* ในส่วนของการอัปเดตรูปโปรไฟล์นั้น เราจะตั้งให้ full name, email เป็น readonly */}
          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">{authUser?.fullName}</p>
            </div>

            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">{authUser?.email}</p>
            </div>
          </div>

          <div className="mt-6 bg-base-300 rounded-xl p-6">
            <h2 className="text-lg font-medium  mb-4">Account Information</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-zinc-700">
                <span>Member Since</span>
                <span>{authUser.createdAt?.split("T")[0]}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span>Account Status</span>
                <span className="text-green-500">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
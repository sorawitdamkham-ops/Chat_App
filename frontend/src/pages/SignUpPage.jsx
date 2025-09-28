import { MessageSquare } from "lucide-react";
import { useState } from "react"
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";
import AuthImagePattern from "../components/AuthImagePattern";
import toast from "react-hot-toast";


const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",

  });

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {
    //ตรวจสอบว่ามีการกรอกชื่อและอีเมลมาหรือไม่ ถ้าหากไม่ จะขึ้นข้อความเตือน
    //react-hot-toast คือ ไลบรารีสำหรับ React ที่ใช้แสดง toast notification (ข้อความแจ้งเตือนเล็ก ๆ ด้านบน/ด้านล่างของหน้า) แบบง่าย ๆ และสวยงาม 
    //หรือเรียกว่าเป็นการตรวจสอบว่า user กรอกข้อมูลมาถูกต้องกับ format หรือไม่
    if (!formData.fullName.trim()) return toast.error("Full name is required.")
    if (!formData.email.trim()) return toast.error("Email is required.")
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");

    return true
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    //เก็บค่า boolean success ว่ามีการกรอกข้อมูลมาถูกต้องตาม format หรือไม่ หากถูกต้อง success จะเป็น true
    const success = validateForm();
    if (success===true) signup(formData);
  }
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* แถบด้านซ้าย */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center
              group-hover:bg-primary/20 transition-colors">
                {/* ดึงไอคอนจาก lucide react มาใช้ */}
                <MessageSquare className="size-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Create Account</h1>
              <p className="text-base-content/60">Get started wwith your free account</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Full Name</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="size-5 text-base-content/40 z-999" />
                </div>
                <input
                  type="text"
                  className={`input input-bordered w-full pl-10`}
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="size-5 text-base-content/40 z-999" />
                </div>
                <input
                  type="email"
                  className={`input input-bordered w-full pl-10`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="size-5 text-base-content/40 z-999" />
                </div>
                <input
                  //ส่วนสำคัณที่เป็นตัวบอกว่าจะซ่อนหรือว่าแสดง password (type="text" โชว์ข้อความ, type="password" โชว์จุด)
                  type={showPassword ? "text" : "password"}
                  className={`input input-bordered w-full pl-10`}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="size-5 text-base-content/40" />
                  ) : (
                    <Eye className="size-5 text-base-content/40" />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={isSigningUp}>
              {isSigningUp ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Create Account"
              )}
            </button>



          </form>

          {/*ถ้าเรากดปุ่ม signin เว็บจะเปิดหน้า login ให้เรา */}
          <div className="text-center">
            <p className="text-base-content/60">
              Already have an account?{" "}
              <Link to="/login" className="link link-primary">
                Sign in
              </Link>
            </p>
          </div>

        </div>
      </div>

      {/* ทำทางฝั่งขวาต่อ */}

      <AuthImagePattern
        title="Join our community"
        subtitle="Connect with friends, share moments, and stay in touch with your loved ones."
      />

    </div>



  )
}

export default SignUpPage
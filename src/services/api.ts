import { fakeUsers, User } from "../lib/fakeDB";

export const api = {
  register: async (data: User) => {
    const exists = fakeUsers.find(u => u.emailOrPhone === data.emailOrPhone);
    if (exists) {
      return { success: false, message: "این کاربر قبلا ثبت نام کرده" };
    }
    fakeUsers.push(data);
    return { success: true, message: "ثبت نام موفق", otp: "123456", user: {
      emailOrPhone: data.emailOrPhone,
      role: data.role || "admin", 
      name: data.name || "",     
    } };
  },
  verifyOTP: async (emailOrPhone: string, otp: string) => {
    if (otp === "123456") return { success: true };
    return { success: false, message: "کد OTP اشتباه است" };
  },
  login: async (emailOrPhone: string, password: string) => {
    const user = fakeUsers.find(
      u => u.emailOrPhone === emailOrPhone && u.password === password
    );
    if (!user) return { success: false, message: "اطلاعات اشتباه است" };
    return { success: true, user };
  },
  updateProfile: async (data: Partial<User>) => {
  await new Promise(res => setTimeout(res, 600));

  return {
    success: true,
    user: data,
  };
},

  getDashboardData: async () => {
    return [
      { name: "Jan", value: Math.random() * 100 },
      { name: "Feb", value: Math.random() * 100 },
      { name: "Mar", value: Math.random() * 100 },
    ];
  },
};

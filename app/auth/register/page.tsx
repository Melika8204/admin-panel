"use client";

import React, { useState } from "react";
import { RegisterForm } from "./RegisterForm";
import { SendOTPForm } from "./SendOTPForm";
import { api } from "@/src/services/api";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { loginSuccess } from "@/src/store/authSlice";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [step, setStep] = useState<"register" | "otp">("register");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
const handleRegister = async (data: any) => {
  try {
    const res = await api.register(data);
    console.log("register response:", res);

    if (!res.success) return alert(res.message);

    setEmailOrPhone(data.emailOrPhone);
    setPassword(data.password);

    setTempUser(res.user);

    setStep("otp");
  } catch (err: any) {
    alert("خطا در ثبت نام");
  }
};

const [tempUser, setTempUser] = useState<any>(null);

const handleOTPVerified = async (otp: string) => {
  try {
    const res = await api.verifyOTP(emailOrPhone, otp);
    if (!res.success) return alert(res.message);

    if (tempUser) {
      dispatch(loginSuccess(tempUser));
    }

    router.push("/panel/dashboard");
  } catch (err: any) {
    alert("خطا در تایید OTP");
    setStep("register");
  }
};

  return (
    <div className="text-slate-100 min-h-screen overflow-hidden flex relative" dir="rtl">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] bg-teal-500/20 rounded-full blur-[150px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-15%] left-[-15%] w-[40%] h-[40%] bg-cyan-400/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]" />
      </div>

      {/* Left Illustration */}
      <div className="hidden lg:flex flex-1 relative flex-col items-center justify-center p-12 overflow-hidden border-l border-white/5">
        <div className="absolute inset-0 opacity-10" />
        <div className="relative z-10 max-w-lg text-center">
          <h1 className="text-4xl font-extrabold mb-6 tracking-tight leading-tight">
            مدیریت هوشمند <br />
            <span className="text-teal-400">کسب و کار شما</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-12">
            به سیستم جامع مدیریت خوش آمدید.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative">
        <div className="w-full max-w-[460px] glass-card rounded-[2.5rem] p-10 shadow-2xl relative border border-teal-400/20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-teal-400/60 shadow-tealGlow animate-pulse-slow"></div>

          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-white mb-3">
              {step === "register" ? "ثبت‌نام در حساب کاربری" : "ارسال کد OTP"}
            </h2>
            <p className="text-slate-400 text-sm">
              {step === "register"
                ? "اطلاعات خود را وارد کنید"
                : `کد OTP برای ${emailOrPhone} ارسال شد`}
            </p>
          </div>

          {step === "register" ? (
            <RegisterForm onSubmit={handleRegister} />
          ) : (
            <SendOTPForm emailOrPhone={emailOrPhone} onVerified={handleOTPVerified} />
          )}

          <p className="text-xs text-slate-400 text-center mt-4">
            قبلا ثبت نام کرده اید؟{" "}
            <a className="text-teal-400 font-bold hover:underline" href="/auth/login">
              ورود
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

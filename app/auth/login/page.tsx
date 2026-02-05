"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { api } from "@/src/services/api"; 
import { useDispatch } from "react-redux";
import { loginSuccess } from "@/src/store/authSlice";
import { useRouter } from "next/navigation";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

type LoginFormData = {
  emailOrPhone: string;
  password: string;
};

const schema = yup.object({
  emailOrPhone: yup.string().required("وارد کردن ایمیل یا شماره الزامی است"),
  password: yup.string().required("وارد کردن رمز عبور الزامی است"),
});
export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<LoginFormData> = async (data) => {
    const res = await api.login(data.emailOrPhone, data.password);
    if (!res.success) return alert(res.message);

    dispatch(loginSuccess(res.user));
    router.push("/panel/dashboard");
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
            <h2 className="text-2xl font-black text-white mb-3">ورود به حساب کاربری</h2>
            <p className="text-slate-400 text-sm">ایمیل یا شماره و رمز عبور خود را وارد کنید</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">ایمیل یا شماره</label>
              <input
                {...register("emailOrPhone")}
                placeholder="info@example.com یا 09123456789"
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none placeholder:text-slate-600"
              />
              {errors.emailOrPhone && (
                <p className="text-xs text-red-500 mt-1">{errors.emailOrPhone.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-1">رمز عبور</label>
              <input
                type="password"
                {...register("password")}
                placeholder="••••••"
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none placeholder:text-slate-600"
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-teal-400 hover:bg-teal-500 text-slate-900 font-bold py-3 rounded-xl transition-all duration-300"
            >
              ورود
            </button>
          </form>

          <p className="text-xs text-slate-400 text-center mt-4">
            حساب کاربری ندارید؟{" "}
            <a className="text-teal-400 font-bold hover:underline" href="/auth/register">
              ثبت‌نام
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}


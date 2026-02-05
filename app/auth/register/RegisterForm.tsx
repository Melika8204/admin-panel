"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const phoneRegex = /^09\d{9}$/;

const schema = yup.object({
  name: yup.string().optional(),
  emailOrPhone: yup
    .string()
    .required("وارد کردن ایمیل یا شماره الزامی است")
    .test("email-or-phone", "ایمیل یا شماره معتبر نیست", (value) => {
      if (!value) return false;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || phoneRegex.test(value);
    }),
  password: yup.string().min(6, "پسورد باید حداقل ۶ کاراکتر باشد").required(),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "پسوردها مطابقت ندارند")
    .required(),
});

type FormData = yup.InferType<typeof schema>;

interface Props {
  onSubmit: SubmitHandler<FormData>;
}

export const RegisterForm: React.FC<Props> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* نام */}
      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">نام (اختیاری)</label>
        <input
          {...register("name")}
          placeholder="نام"
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none placeholder:text-slate-600"
        />
      </div>

      {/* ایمیل یا شماره */}
      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">ایمیل یا شماره</label>
        <input
          {...register("emailOrPhone")}
          placeholder="info@example.com یا 09123456789"
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none placeholder:text-slate-600"
        />
        {errors.emailOrPhone && (
          <p className="text-xs text-red-500 mt-1">{errors.emailOrPhone.message}</p>
        )}
      </div>

      {/* پسورد */}
      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">پسورد</label>
        <input
          type="password"
          {...register("password")}
          placeholder="••••••"
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none placeholder:text-slate-600"
        />
        {errors.password && (
          <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
        )}
      </div>

      {/* تکرار پسورد */}
      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">تکرار پسورد</label>
        <input
          type="password"
          {...register("confirmPassword")}
          placeholder="••••••"
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none placeholder:text-slate-600"
        />
        {errors.confirmPassword && (
          <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* دکمه ثبت‌نام */}
      <button
        type="submit"
        className="w-full bg-teal-400 hover:bg-teal-500 text-slate-900 font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
      >
        ثبت‌نام
      </button>
    </form>
  );
};

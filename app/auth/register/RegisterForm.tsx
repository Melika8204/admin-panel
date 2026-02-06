"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const phoneRegex = /^09\d{9}$/;
const hasUpperCase = /[A-Z]/;
const hasLowerCase = /[a-z]/;
const hasSpecialChar = /[^A-Za-z0-9]/;



const schema = yup.object({
  name: yup.string().optional(),

  emailOrPhone: yup
    .string()
    .required("وارد کردن ایمیل یا شماره الزامی است")
    .test("email-or-phone", "ایمیل یا شماره معتبر نیست", (value) => {
      if (!value) return false;
      return (
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
        phoneRegex.test(value)
      );
    }),

  password: yup
    .string()
    .required("پسورد الزامی است")
    .test("password-strength", function (value) {
      if (!value) {
        return this.createError({ message: "پسورد الزامی است" });
      }

      const errors: string[] = [];

      if (value.length < 6) errors.push("حداقل ۶ کاراکتر");
      if (!hasUpperCase.test(value)) errors.push("حداقل یک حرف بزرگ");
      if (!hasLowerCase.test(value)) errors.push("حداقل یک حرف کوچک");
      if (!hasSpecialChar.test(value)) errors.push("حداقل یک کاراکتر خاص (@#!…)");

      if (errors.length > 0) {
        return this.createError({
          message: errors.join("، "),
        });
      }

      return true;
    }),

  confirmPassword: yup
    .string()
    .required("تکرار پسورد الزامی است")
    .oneOf([yup.ref("password")], "پسوردها مطابقت ندارند"),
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
      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">
          نام (اختیاری)
        </label>
        <input
          {...register("name")}
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">
          ایمیل یا شماره
        </label>
        <input
          {...register("emailOrPhone")}
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm"
        />
        {errors.emailOrPhone && (
          <p className="text-xs text-red-500 mt-1">
            {errors.emailOrPhone.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">
          پسورد
        </label>
        <input
          type="password"
          {...register("password")}
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm"
        />
        {errors.password && (
          <p className="text-xs text-red-500 mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-400 mb-2">
          تکرار پسورد
        </label>
        <input
          type="password"
          {...register("confirmPassword")}
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 px-4 text-sm"
        />
        {errors.confirmPassword && (
          <p className="text-xs text-red-500 mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-teal-400 hover:bg-teal-500 text-slate-900 font-bold py-4 rounded-2xl"
      >
        ثبت‌نام
      </button>
    </form>
  );
};

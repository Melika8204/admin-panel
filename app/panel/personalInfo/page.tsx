"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/src/store";
import { updateProfile } from "@/src/store/authSlice";
import { api } from "@/src/services/api";

export default function PersonalInfoPage() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmailOrPhone(user.emailOrPhone || "");
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await api.updateProfile({
        name,
        emailOrPhone,
      });

      if (res.success) {
        dispatch(updateProfile(res.user));
        setSuccess(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl font-black text-white mb-1">
          اطلاعات شخصی
        </h1>
        <p className="text-xs text-slate-400">
          ویرایش اطلاعات حساب کاربری
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-[#0d1117]/70 backdrop-blur-xl border border-white/5 rounded-3xl p-8 space-y-6"
      >
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-2">
            نام و نام خانوادگی
          </label>
          <div className="relative">
           
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border border-white/5 rounded-xl pr-12 pl-4 py-3 text-sm text-white
              focus:ring-1 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all"
              placeholder="نام خود را وارد کنید"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-400 mb-2">
            ایمیل یا شماره موبایل
          </label>
          <div className="relative">
         
            <input
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="w-full bg-white/5 border border-white/5 rounded-xl pr-12 pl-4 py-3 text-sm text-white
              focus:ring-1 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all"
              placeholder="example@email.com"
            />
          </div>
        </div>

        {success && (
          <div className="text-emerald-400 text-xs font-bold">
           اطلاعات با موفقیت ذخیره شد
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-black text-sm
          bg-gradient-to-r from-cyan-400 to-teal-400
          text-[#05070a]
          hover:opacity-90 transition-all
          disabled:opacity-50"
        >
          {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
        </button>
      </form>
    </div>
  );
}

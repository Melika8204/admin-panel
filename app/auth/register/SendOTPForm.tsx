"use client";

import React, { useState } from "react";

interface Props {
  emailOrPhone: string;
  onVerified: (otp: string) => void;
  onBack?: () => void; 
}

export const SendOTPForm: React.FC<Props> = ({ emailOrPhone, onVerified, onBack }) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState(`کد OTP به ${emailOrPhone} ارسال شد`);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim()) return setError("کد را وارد کنید");

    if (otp === "123456") {
      onVerified(otp);
    } else {
      setError("کد OTP اشتباه است");
    }
  };

  const handleResend = () => {
    setOtp("");
    setError("");
    const newOtp = "123456"; 
    console.log("OTP جدید:", newOtp);
    setInfo(`کد OTP جدید به ${emailOrPhone} ارسال شد`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* <p className="text-slate-400 text-sm">{info}</p> */}

      <input
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="123456"
        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-3 px-4 text-sm focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none placeholder:text-slate-600"
      />
      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        type="submit"
        className="w-full bg-teal-400 text-slate-900 font-bold py-3 rounded-2xl hover:bg-teal-500 transition-all"
      >
        تایید OTP
      </button>

      <div className="flex justify-between mt-2 text-xs text-slate-400">
        <button
          type="button"
          onClick={handleResend}
          className="hover:underline text-teal-400 font-bold"
        >
          ارسال مجدد OTP
        </button>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="hover:underline text-teal-400 font-bold"
          >
            شماره اشتباه است؟
          </button>
        )}
      </div>
    </form>
  );
};

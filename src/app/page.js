"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Joi from "joi";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Validasyon şemaları
  const loginSchema = Joi.object({
    username: Joi.string().min(3).max(25).required(),
    password: Joi.string().min(6).max(20).required(),
  });

  const signupSchema = Joi.object({
    username: Joi.string().min(3).max(25).required(),
    email: Joi.string().email({ tlds: { allow: false } }).required(),
    password: Joi.string().min(6).max(20).required(),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const schema = isLogin ? loginSchema : signupSchema;
    const { error } = schema.validate(isLogin ? { username, password } : { username, email, password });

    if (error) {
      setErrorMessage(error.details[0].message);
      setLoading(false);
      return;
    }

    // Basit environment kontrolü (daha önceki LoginPage mantığı)
    if (isLogin) {
      const envUser = process.env.NEXT_PUBLIC_LOGIN_USER;
      const envPass = process.env.NEXT_PUBLIC_LOGIN_PASS;

      if (username === envUser && password === envPass) {
        Cookies.set("isLoggedIn", "true", { expires: 1 });
        router.push("/anasayfa");
      } else {
        setErrorMessage("Kullanıcı adı veya şifre hatalı!");
      }
    } else {
      // Signup sonrası otomatik login
      Cookies.set("isLoggedIn", "true", { expires: 1 });
      router.push("/anasayfa");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#c8a4ae] p-4">
      {/* Logo */}
      <Image
        src="/livas.svg"
        width={300}
        height={300}
        alt="Luma Store"
        className="w-64 h-auto mb-6 animate-fade-in"
      />

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-50 dark:bg-gray-900 shadow-lg rounded-2xl p-8 flex flex-col gap-6 w-full max-w-md transition-transform transform hover:scale-[1.02]"
      >
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-50 text-center">
          {isLogin ? "Hoşgeldin!" : "Hesap Oluştur"}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-4">
          {isLogin ? "Devam etmek için giriş yap" : "Hesabın yoksa kaydol"}
        </p>

        {/* Hata mesajı */}
        {errorMessage && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg border border-red-400 animate-shake">
            {errorMessage}
          </div>
        )}

        {/* Inputlar */}
        <input
          type="text"
          placeholder="Kullanıcı Adı"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          disabled={loading}
          required
        />
        {!isLogin && (
          <input
            type="email"
            placeholder="E-posta"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            disabled={loading}
            required
          />
        )}
        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          disabled={loading}
          required
        />

        {/* Submit */}
        <button
          type="submit"
          className="bg-[#8A3D54] text-white py-3 rounded-lg font-semibold hover:bg-pink-900 transition"
          disabled={loading}
        >
          {loading
            ? isLogin
              ? "Giriş Yapılıyor..."
              : "Kaydediliyor..."
            : isLogin
            ? "Giriş Yap →"
            : "Kaydol →"}
        </button>

        {/* Toggle */}
        <p className="text-gray-500 dark:text-gray-400 text-center mt-2">
          {isLogin ? "Hesabın yok mu?" : "Zaten hesabın var mı?"}{" "}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-indigo-500 hover:underline font-semibold"
          >
            {isLogin ? "Kaydol" : "Giriş Yap"}
          </button>
        </p>
      </form>
    </div>
  );
}

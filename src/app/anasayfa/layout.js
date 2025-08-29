"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";
import ThemeSwitch from "@/components/ThemeSwitch";

export default function AnasayfaLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [username, setUsername] = useState("admin"); // Örnek kullanıcı adı
  const [darkMode, setDarkMode] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  // Tema kontrolü
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDarkMode(false);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    setDarkMode(newMode);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsSidebarOpen(false);
    router.push("/");
  };

  const navLinks = [
    { href: "/anasayfa", label: "Ana Sayfa" },
    { href: "/anasayfa/charts", label: "Grafikler" },
  ];

  // Eğer giriş sayfasındaysak sidebar gizlenir
  const showSidebar = pathname !== "/";

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 text-white p-5 bg-[#c8a4ae] dark:bg-[#CF9191] transition-colors duration-300 ">
        {/* Logo Bölümü */}
        <div className="flex justify-center mb-8">
          <img
            src="/livas.svg"
            alt="Logo"
            className="h-50 md:h-65 w-auto object-contain"
          />
        </div>

        {/* Profil Bölümü */}
        <div className="flex items-center gap-3 mb-6 ">
          <img
            src={`https://ui-avatars.com/api/?name=${username}&background=790f46&color=fff&size=32`}
            alt="Profil"
            className="w-10 h-10 rounded-full border-2 border-white"
          />
          <div className="flex flex-col">
            <span className="font-semibold">{username || "Misafir"}</span>

            <Link
              href="/anasayfa/settings"
              className="text-sm text-gray-300 hover:underline"
            >
              Ayarlar
            </Link>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-6">Menü</h2>
        <nav className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-2 py-1 rounded hover:${
                darkMode ? "#CF9191" : "#C48AFF"
              } transition ${
                pathname === link.href
                  ? `${darkMode ? "#CF9191" : "#C48AFF"} font-bold`
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Dark Mode Toggle */}
        <div className="mt-6">
          <ThemeSwitch darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </div>

        <div className="mt-auto pt-6 border-t border-[#C48AFF]">
          <p className="mb-2">Merhaba, {username}</p>
          <LogoutButton onClick={handleLogout} />
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className={`fixed inset-0 z-40 md:hidden w-[50%] bg-[#c8a4ae]`}
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-64 text-white z-50 md:hidden transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } ${darkMode ? "#CF9191" : "#4E3672"}`}
      >
        {/* Logo Bölümü */}
        <div className="flex justify-center p-4 border-b border-[#C48AFF]">
          <img
            src="/livas.svg"
            alt="Logo"
            className="h-50 md:h-20 w-auto object-contain"
          />
        </div>

        {/* Profil Bölümü */}
        <div className="flex items-center gap-3 p-4 border-b border-[#C48AFF]">
          <img
            src={`https://ui-avatars.com/api/?name=${username}&background=790f46&color=fff&size=32`}
            alt="Profil"
            className="w-10 h-10 rounded-full border-2 border-white"
          />

          <div className="flex flex-col">
            <span className="font-semibold">{username || "Misafir"}</span>
            <Link
              href="/anasayfa/settings"
              onClick={() => setIsSidebarOpen(false)}
              className="text-sm text-gray-300 hover:underline"
            >
              Ayarlar
            </Link>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="ml-auto">
            <X size={28} />
          </button>
        </div>

        <nav className="flex flex-col gap-4 p-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsSidebarOpen(false)}
              className={`px-2 py-1 rounded hover:${
                darkMode ? "#CF9191" : "#C48AFF"
              } transition ${
                pathname === link.href
                  ? `${darkMode ? "#CF9191" : "#C48AFF"} font-bold`
                  : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-6">
            <ThemeSwitch darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          </div>
        </nav>

        <div className="mt-auto p-4 border-t border-[#C48AFF]">
          <p className="mb-2">Merhaba, {username}</p>
          <LogoutButton onClick={handleLogout} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 relative">
        {/* Mobil logo - sidebar kapalıyken */}
        {!isSidebarOpen && (
          <div className="flex justify-center mb-4 md:hidden">
            <img
              src="/livas.svg"
              alt="Logo"
              className="h-50 w-auto object-contain"
            />
          </div>
        )}

        <div className="flex justify-between items-center mb-4 md:hidden">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2">
            <Menu size={28} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

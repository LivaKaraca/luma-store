"use client";

import { useState } from "react";
import ProfileForm from "./ProfileForm";
import NotificationsForm from "./NotificationsForm";
import PasswordForm from "./PasswordForm";

export default function SettingTabs() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div>
      <div className="flex border-b border-gray-500 mb-4">
        <button
          className={`px-4 py-2 ${activeTab === "profile" ? "border-b-2 border-[#C48AFF] font-bold" : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          Profil
        </button>
        <button
          className={`px-4 py-2 ${activeTab === "notifications" ? "border-b-2 border-[#C48AFF] font-bold" : ""}`}
          onClick={() => setActiveTab("notifications")}
        >
          Bildirimler
        </button>
        <button
          className={`px-4 py-2 ${activeTab === "password" ? "border-b-2 border-[#C48AFF] font-bold" : ""}`}
          onClick={() => setActiveTab("password")}
        >
          Şifre
        </button>
      </div>

      <div>
        {activeTab === "profile" && <ProfileForm />}
        {activeTab === "notifications" && <NotificationsForm />}
        {activeTab === "password" && <PasswordForm />}
      </div>
    </div>
  );
}

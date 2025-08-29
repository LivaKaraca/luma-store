"use client";

import SettingTabs from "./components/SettingTabs";

export default function SettingsPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Ayarlar</h1>
      <SettingTabs />
    </div>
  );
}

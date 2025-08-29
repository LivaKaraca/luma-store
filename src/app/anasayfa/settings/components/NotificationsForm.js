"use client";

import { useState } from "react";

export default function NotificationsForm() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);

  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Bildirimler</h2>
      <div className="flex flex-col gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={() => setEmailNotifications(!emailNotifications)}
          />
          E-posta Bildirimleri
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={pushNotifications}
            onChange={() => setPushNotifications(!pushNotifications)}
          />
          Push Bildirimleri
        </label>
      </div>
    </div>
  );
}
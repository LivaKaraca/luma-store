"use client";

export default function PasswordForm() {
  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Şifre Değişikliği</h2>
      <form className="flex flex-col gap-2">
        <input type="password" placeholder="Eski Şifre" className="p-2 border rounded" />
        <input type="password" placeholder="Yeni Şifre" className="p-2 border rounded" />
        <input type="password" placeholder="Yeni Şifre Onay" className="p-2 border rounded" />
        <button type="submit" className="mt-2 px-4 py-2 bg-[#8A3D54] text-white rounded">Güncelle</button>
      </form>
    </div>
  );
}

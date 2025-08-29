"use client";

export default function ProfileForm() {
  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Profil Bilgileri</h2>
      <form className="flex flex-col gap-2">
        <input placeholder="Ad" className="p-2 border rounded" />
        <input placeholder="Soyad" className="p-2 border rounded" />
        <input placeholder="Kullanıcı Adı" className="p-2 border rounded" />
        <input placeholder="E-posta" className="p-2 border rounded" />
        <button type="submit" className="mt-2 px-4 py-2 bg-[#8A3D54] text-white rounded">Güncelle</button>
      </form>
    </div>
  );
}

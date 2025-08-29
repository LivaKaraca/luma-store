// // components/AuthStatus.js
// "use client";

// import { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';

// export default function AuthStatus({ handleCloseSidebar }) {
//   const [username, setUsername] = useState("");
//   const router = useRouter();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUsername(JSON.parse(storedUser).name);
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     // İstemci tarafında çıkış yapıldığında ana sayfaya yönlendiriyoruz,
//     // layout'taki yönlendirme mantığı bu durumu yakalayacaktır.
//     router.push("/login");
//     if (handleCloseSidebar) {
//       handleCloseSidebar();
//     }
//   };

//   if (!username) {
//     // Kullanıcı giriş yapmadıysa
//     return null;
//   }

//   return (
//     <>
//       <p className="mb-2">Merhaba, {username}</p>
//       <button
//         onClick={handleLogout}
//         className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
//       >
//         Çıkış Yap
//       </button>
//     </>
//   );
// }
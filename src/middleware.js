// import { NextResponse } from 'next/server';//Next.js in sunucu tarafında kullanılan NextResponse
// //sınıfını içeri aktar. bu sınıf; yönlendirme(redirect), çerez işlemleri, istek başlıklarını(headers)
// //değiştirme gibi middleware işlemlerini yapmamızı sağlar

// export function middleware(request) {
//   //Next.js in middleware olarak tanıdığı ana fonskiyon. her istek geldiğinde bu fonk. çalışır
//   //ve request adında, gelen istekle ilgili tüm bilgileri(URL,çerezler,başlıklar vb.) içeren bir 
//   //nesne alır

//   const authToken = request.cookies.get('auth_token');//gelen isteğin çerezleri arasından adı auth_token
//   //olan çerezi okur. bir kullanıcının oturum açtığını genellikle böyle bir çerezin varlığıyla anlarız
//   //eğer çerez varsa authToken nesnesi dolu,yoksa null olur

//   const pathname = request.nextUrl.pathname;//isteğin gönderildiği sayfanın yolunu (/profile,
//   // /dashboard gibi) alır

//   const isProtectedRoute = pathname !== '/login';//mevcut sayfanın login sayfası olup olmadığını
//   //kontrol eden bir boolean değişken oluşturur

//   //bu blok sadece login sayfası olmayan yollara gelen istekler için çalışır. yani bu blok
//   // login sayfasını koruma mekanizmasını dışında tutar
//   if (isProtectedRoute) {
//     if (!authToken) {//korumalı bir sayfaya girmeye çalışan kullanıcının oturumu açık değilse çalışır
//       const loginUrl = new URL('/login', request.url);// NextResponse.redirect fonksiyonuna vereceğimiz,
//       //yönlendirilecek olan yeni URL yi oluşturur. bu, kullanıcıyı uygulamanın /login sayfasına yönlendirecek
//       return NextResponse.redirect(loginUrl);//isteği durdurur ve kullanıcının tarayıcısına /login
//       //sayfasına gitmesini söyleyen bir yönlendirme yanıtı gönderir. bu noktada kullanıcının gitmeye çalıştığı
//       //orijinal sayfanın içeriği asla yüklenmez
//     }
//   }

//   // Her şey yolundaysa isteğe devam et
//   return NextResponse.next();//eğer kod bu satıra kadar geldiyse bu demektir ki ya kullanıcı login sayfasında
//   //ya da korumalı bir sayfaya girmeye çalışıyordur ve oturumu açıktır. bu fonksiyon, isteğin normal akışında
//   //devam etmesini ve kullanıcının istedği sayfaya erişmesini sağlar
// }

// // Middleware'ın hangi yollarda çalışacağını belirtir.
// // Bu örnekte, sadece /login dışındaki tüm yollarda çalışır.
// export const config = {
//   matcher: [
//     '/((?!api|_next|favicon.ico|login).*)',
//   ],
// };
//-------------------------------------------------------------------------------------------------------
// import { NextResponse } from "next/server";

// export function middleware(req) {
//   const { pathname } = req.nextUrl;

//   // Her zaman izin verilecek pathler
//   const allowedPaths = [
//     "/login",
//     "/favicon.ico",
//     "/livas.svg", // logon burada
//   ];

//   // Eğer path /_next veya /api ile başlıyorsa izin ver
//   if (pathname.startsWith("/_next") || pathname.startsWith("/api")) {
//     return NextResponse.next();
//   }

//   // Eğer izin verilen pathlerden biriyse geç
//   if (allowedPaths.includes(pathname)) {
//     return NextResponse.next();
//   }

//   // Kontrol: login yapılmamışsa yönlendir
//   const isLoggedIn = req.cookies.get("token"); // sen token'ı ne olarak tutuyorsan ona göre
//   if (!isLoggedIn) {
//     return NextResponse.redirect(new URL("/login", req.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/:path*"],
// };
//-------------------------------------------------------------------

import { NextResponse } from "next/server";

export function middleware(request) {
  const isLoggedIn = request.cookies.get("isLoggedIn")?.value;

  if (!isLoggedIn && request.nextUrl.pathname.startsWith("/anasayfa")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/anasayfa/:path*"],
};

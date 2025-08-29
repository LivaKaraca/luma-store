import "./globals.css";

export const metadata = {
  title: "LUMA STORE",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}

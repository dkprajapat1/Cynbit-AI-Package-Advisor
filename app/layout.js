import "./globals.css";

export const metadata = {
  title: "Website Development Services | Cynbit Technologies",
  description:
    "Cynbit Technologies designs and develops fast, SEO-ready business websites, e-commerce storefronts, and custom web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f8f9fa] text-[#14181f] antialiased">
        {children}
      </body>
    </html>
  );
}

import "./globals.css";
import Navbar from "../components/Navbar.jsx";

export const metadata = {
  title: "Modern Landing Page",
  description: "Clean minimal landing page for portfolio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

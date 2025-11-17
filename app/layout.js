import { Poppins, Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/Components/header/Header";
import Footer from "@/Components/footer/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "G-Noxa Group",
  description: "G-Noxachemical corporate website",
  metadataBase: new URL("https://www.g-noxachemical.example"),
  icons: { icon: "/favicon.ico" },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${roboto.variable}`}>

        <Header />
        <main>
          {children}
        </main>
        <Footer />

      </body>
    </html>
  );
}

import "./site.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { StoreProvider } from "../components/StoreProvider";
import BagDrawer from "../components/BagDrawer";

export const metadata = {
  title: "Cultreboat | Made of Many Stories",
  description: "Handmade pieces for the way you live now. Rooted in old-world craft and made by real hands.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <a className="skip-link" href="#main">Skip to content</a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}

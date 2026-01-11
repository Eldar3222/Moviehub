import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "MovieHub",
  description: "Movies from TMDB"
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./componanats/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Footer from "./componanats/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      {/* spacing for fixed navbar */}
      <div className="pt-[140px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer/>
    </BrowserRouter>
  );
}

export default App;
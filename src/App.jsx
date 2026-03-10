import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./nav";
import Footer from "./Footer";

import Home1 from "./Home1";
import Home2 from "./Home2";
import About from "./About";
import Blog from "./Blog";
import Booking from "./Booking";
import Faqus from "./Faqus";
import Team from "./Team";
import Menu1 from "./Menu1";
import Menu2 from "./Menu2";
import Menu3 from "./Menu3";
import Mainblog from "./Mainblog";
import Shopside from "./Shopside";
import Cart from "./Cart";
import Whichlist from "./Whichlist";
import Checkout from "./Checkout";
import Login from "./Login";
import Contact2 from "./Contact2";
import Shop from "./Shop";
import Ourservice from "./Ourservice";

function App() {
  return (
    <BrowserRouter>

      {/* ⭐ Navbar ALWAYS visible */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home1 />} />
        <Route path="/home2" element={<Home2 />} />

        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/faqus" element={<Faqus />} />
        <Route path="/team" element={<Team />} />

        <Route path="/menu1" element={<Menu1 />} />
        <Route path="/menu2" element={<Menu2 />} />
        <Route path="/menu3" element={<Menu3 />} />

        <Route path="/main" element={<Mainblog />} />

        <Route path="/shop" element={<Shop />} />
        <Route path="/shopside" element={<Shopside />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/whichlist" element={<Whichlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />

        <Route path="/contact" element={<Contact2 />} />
        <Route path="/ourservice" element={<Ourservice />} />

        {/* ⭐ 404 fallback */}
        <Route path="*" element={<h1 style={{textAlign:"center", marginTop:"100px"}}>404 Page Not Found</h1>} />
      </Routes>

      {/* ⭐ Footer ALWAYS at bottom */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Nav/Navbar";
import Home from "./Components/Pages/Home";
import About from "./Components/Pages/About";
import Contact from "./Components/Pages/Contact";
import Signup from "./Components/Pages/Singup";
import Footer from "./Components/Footer/Footer";
import Login from './Components/Pages/Login';
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />}>
            Home
          </Route>
          <Route path="/About" element={<About />}>
            About
          </Route>
          <Route path="/Contact" element={<Contact />}>
            Contact
          </Route>
          <Route path="/Signup" element={<Signup />}>
            Sign Up
          </Route>
          <Route path="/login" element={<Login />} /><Route/>
        </Routes>
        <Footer />
      </BrowserRouter>

      {/* <Login />

    <Signup />



<footer>
  
</footer> */}
    </>
  );
}

export default App;

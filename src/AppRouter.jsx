import { BrowserRouter, Routes, Route } from "react-router";
import NotFound from "./pages/NotFound.jsx";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Logement from "./pages/logement.jsx";

export default function AppRouter() {
    return (
        <BrowserRouter>
       <Header/>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/a-propos" element={<About />} />
                <Route path="/logement/:id" element={<Logement />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}
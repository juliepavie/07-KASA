import { NavLink } from "react-router";
import logokasa from "../assets/logo-kasa.svg";
import "./header.scss";


function Header() { 
    return (
    <header className="site-header">
        <img  className="logo" src={logokasa} alt="Logo Kasa" />
        <nav className="site-nav">
            <NavLink to="/">Accueil</NavLink>
            <NavLink to="/a-propos">A propos</NavLink>
        </nav>
    </header>
 );
}
export default Header;

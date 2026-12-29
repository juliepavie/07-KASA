import logokasa from "../assets/logo-kasa.svg";
import "./footer.scss";



function Footer() {
    return (
        <footer className="site-footer">
            <img  className="footer-logo" src={logokasa} alt="Logo Kasa" />
            <p>&copy; 2020 Kasa. All rights reserved</p>
        </footer>
    );
}
export default Footer;

import "./Banner.scss";


function Banner(props) {
    return(
        <section className={props.variant === "about" ? "banner banner-about" : "banner"}>
            {props.title && <h1>{props.title}</h1>}
        </section>
    );
}

export default Banner;
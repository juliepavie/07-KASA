import "./Banner.scss";


function Banner(props) {
    return(
        <section className="banner">
            <h1>{props.title}</h1>
        </section>
    );
}

export default Banner;
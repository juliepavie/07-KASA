import "./Banner.scss";


function Banner(props) {
    return(
        <section className="banner">
           <img src={props.image} alt="banner" className="banner-img" />
            {props.title && <h1>{props.title}</h1>}
        </section>
    );
}

export default Banner;
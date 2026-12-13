import "./card.scss";

function Card(props) {
    return (
        <article className="card">
            <img src={props.cover} alt="" />
            <h2>{props.title}</h2>
        </article>
    );
}
export default Card;
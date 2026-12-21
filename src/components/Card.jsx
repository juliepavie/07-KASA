import "./card.scss";
import {Link} from "react-router";

function Card(props) {
    return (
        <Link className="card" to={`/logement/${props.id}`}>
            <img src={props.cover} alt={props.title} />
            <h2>{props.title}</h2>
        </Link>
    );
}
export default Card;
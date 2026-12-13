import { useParams } from "react-router";
import logements from "../data/logements.json";
import NotFound from "./NotFound.jsx";

function Logement() {
    const { id } = useParams();
    const logement = logements.find((logement) => logement.id === id);

    if (!logement) {
        return <NotFound />;
    }

    return (
        <div>
            <h1>{logement.title}</h1>
        </div>
    );
}

export default Logement;

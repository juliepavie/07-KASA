import { useParams } from "react-router";
import logements from "../data/logements.json";
import NotFound from "./NotFound.jsx";
import "./logement.scss";
import Collapse from "../components/Collapse.jsx"

function Logement() {
    const { id } = useParams();
    const logement = logements.find((logement) => logement.id === id);

    if (!logement) {
        return <NotFound />;
    }

    const note = Number(logement.rating);

    return (
        <div className="logement-page">
            <img className="logement-photo" src={logement.pictures[0]} alt={logement.title} />


            <div className="logement-infos">
                <div>
                    <h1>{logement.title}</h1>
                    <p>{logement.location}</p>
                    <ul className="logement-tags">
                        {logement.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </div>


                <div className="logement-hote-note">
                    <div className="logement-hote">
                        <span>{logement.host.name}</span>
                        <img src={logement.host.picture} alt="" />
                    </div>

                    <div className="logement-note" role="img" aria-label={`${note} sur 5 étoiles`}>
                        {[1, 2, 3, 4, 5].map((numero) => (
                            <span
                                key={numero}
                                className={numero <= note ? "etoile-active" : undefined}
                                aria-hidden="true">
                                &#9733;
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="logement-collapses">
                <Collapse title="Description" content={logement.description} />
                <Collapse title="Equipements" content={
                    <ul>
                        {logement.equipments.map((equipement) => (
                            <li key={equipement}>{equipement}</li>
                        ))}


                    </ul>
                } />

            </div>


        </div>
    );
}

export default Logement;

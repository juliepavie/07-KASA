import { useState } from 'react';
import { useParams } from "react-router";
import logements from "../data/logements.json";
import NotFound from "./NotFound.jsx";
import "./logement.scss";
import Collapse from "../components/Collapse.jsx"

function Logement() {
    const { id } = useParams();
    const logement = logements.find((logement) => logement.id === id);
    const [carousel, setCarousel] = useState({ id, index: 0 });
    
    if (!logement) {
        return <NotFound />;
    }

    const { pictures } = logement;
    const imageCarousel = carousel.id === id ? carousel.index : 0;

    const handleNextImage = () => {
        setCarousel((prev) => {
            const prevIndex = prev.id === id ? prev.index : 0;
            return { id, index: (prevIndex + 1) % pictures.length };
        });
    };

    const handlePrevImage = () => {
        setCarousel((prev) => {
            const prevIndex = prev.id === id ? prev.index : 0;
            return { id, index: prevIndex === 0 ? pictures.length - 1 : prevIndex - 1 };
        });
    };

    const note = Number(logement.rating);

    return (
        <div className="logement-page">
            <div className="carousel">
                <img className="logement-photo" src={pictures[imageCarousel]} alt={logement.title} />
                {(pictures.length > 1) &&
                    <>
                    <button className="carousel__prev btn-slide" 
                            onClick={handlePrevImage}
                            aria-label="Image précédente">
                        &#10094;
                    </button>

                    <button className="carousel__next btn-slide" 
                            onClick={handleNextImage}
                            aria-label="Image suivante">
                       &#10095;
                    </button>
                    <p className="count">{imageCarousel + 1} / {pictures.length}</p>
                    </>
                }
            </div>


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

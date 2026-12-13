import Banner from "../components/Banner.jsx";
import Card from "../components/Card.jsx";
import logements from "../data/logements.json";
import "../components/home.scss";


export default function Home() {


    return (
        <main className="home-page">
            <Banner title="Chez vous, partout et ailleurs" />
            <div className="cards-grid">
                {logements.map((logement) => (
                    <Card
                        key={logement.id}
                        cover={logement.cover}
                        title={logement.title} 
                    />
                ))}
            </div>

        </main>
    );
}
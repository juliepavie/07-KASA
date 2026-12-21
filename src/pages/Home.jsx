import Banner from "../components/Banner.jsx";
import Card from "../components/Card.jsx";
import logements from "../data/logements.json";
import "../components/home.scss";
import bannerHome from "../assets/banner-home.jpg";

export default function Home() {


    return (
        <main className="home-page">
            <Banner image={bannerHome} title="Chez vous, partout et ailleurs" />
            <div className="cards-grid">
                {logements.map((logement) => (
                    <Card
                        key={logement.id}
                        id={logement.id}
                        cover={logement.cover}
                        title={logement.title}
                    />
                ))}
            </div>

        </main>
    );
}
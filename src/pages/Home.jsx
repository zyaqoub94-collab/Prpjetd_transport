
export default function Home() {
    console.log("homeeeeeeeeeeeeeeeeeeeeeeeeeee");

    return (
        <div style={styles.container}>
            <section style={styles.hero}>
                <h1>Bienvenue à les transports Simplon</h1>
                <p style={styles.subtitle}>
                    Une plateforme moderne pour gérer les chauffeurs, passagers, billets
                    et bus.
                </p>
            </section>

            <section style={styles.section}>
                <h2> Objectif du projet</h2>
                <p>
                    Cette application permet de centraliser toutes les informations d’un
                    centre de formation : gestion des chauffeurs, des passagers, des
                    billets et des bus.
                </p>
            </section>

            <section style={styles.section}>
                <h2> Fonctionnalités principales</h2>
                <ul>
                    <li> Gestion des chauffeurs</li>
                    <li> Gestion des bus</li>
                    <li> Gestion des passagers</li>
                    <li> Gestion des billets</li>
                    <li> Relations entre les entités</li>
                </ul>
            </section>
        </div>
    );
}

const styles = {
    container: {
        padding: "30px",
        maxWidth: "900px",
        margin: "0 auto",
        lineHeight: "1.6",
    },

    hero: {
        textAlign: "center",
        marginBottom: "40px",
    },

    subtitle: {
        fontSize: "18px",
        color: "#555",
    },

    section: {
        marginBottom: "30px",
    },
};
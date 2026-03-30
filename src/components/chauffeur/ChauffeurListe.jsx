export default function chauffeurListe() {
    const chauffeurService = new chauffeurService();
    const chauffeurs = chauffeurService.getChauffeurs();
    return (
        <>
            <table className="table table-striped">
                <thead>
                    <tr className="table-dark">
                        <th>prénom</th>
                        <th>nom</th>
                        <th>telephone</th>
                        <th>permis</th>
                    </tr>
                </thead>
                <tbody>
                    {chauffeurs.map((chauffeur) => (
                        <tr key={chauffeur.id_chauffeur}>
                            <td>{chauffeur.prenom}</td>
                            <td>{chauffeur.nom}</td>
                            <td>{chauffeur.telephone}</td>
                            <td>{chauffeur.permis}</td>
                            <button>modiffier</button>
                            <button>supprimer</button>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}
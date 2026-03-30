export class chauffer {

    constructor(id_chauffeur, nom, prenom, telephone, nu_permis,) {

        this.id_chauffeur = id_chauffeur;
        this.nom = nom;
        this.prenom = prenom;
        this.telephone = telephone;
        this.nu_permis = nu_permis;
    }

    toString() {
        return this.nom + " " + this.prenom;
    }


}

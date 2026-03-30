import { chauffeursData } from "../data/fakeData";

export class chauffeurService {
    constructor() {
        this.chauffeurs = chauffeursData;

    }

    getALL() {
        return this.chauffeurs;

    }
}

export default new chauffeurService();



import { Link } from "react-router-dom";
import type { Ecoles } from "../utilitaires/MesTypes";

export default function PiedsPage({id, nomEcole, adresseEcole}:Ecoles) {
  return (
    <div className="d-flex flex-column gap-3 position-fixed bottom-0 start-0 end-0 bg-light p-3 border-top">
        <p>{nomEcole}:{id}</p>
        <div className="d-flex flex-row gap-5">
            <p>{adresseEcole}</p>
        </div>
        <p>Vous etes promoteur d'ecole et voulez enregistrer votre ecole pour l'utilisation de l'application? 
          <Link to="/newEcole">cliquez ici</Link>
          </p>

    </div>
  )
}

import { Link } from "react-router-dom"
import Card from "../composants/Card"
import PiedsPage from "../composants/PiedsPage"

const url_portail_etudiant = "/etudiant"
const url_portail_enseignant = "/enseignant"
const url_portail_admin = "/admin"
const url_portail_parents = "/parents"

export default function Accueil() {
    
  return (
    <div>
        <h1>Bienvenue sur EasySchool</h1>
        <div>
            <p>Vous n'avez pas de compte ? <Link to="/login">cliquer ici</Link></p>  
        </div>

        <div className="container d-flex flex-column align-items-center mt-5">
          <p className="lead fw-bold fs-4 " style={{ color: '#ff007b' }}>CHOISIR VOTRE PORTAIL</p>

          <div className="container d-flex flex-wrap justify-content-center mt-4 mx-auto gap-3">
            <Card titre="Etudiants" description="Vous etes etudiants, cliquer ici" url_destination={url_portail_etudiant}></Card>
            <Card titre="Enseignants" description="Cliquer ici pour acceder au portail parents" url_destination={url_portail_enseignant}></Card>
            <Card titre="Administrateur" description="Membre de l'administration de l'ecole? cliquer ici" url_destination={url_portail_admin}></Card>
            <Card titre="Parents" description="Vous etes parents, cliquer ici" url_destination={url_portail_parents}></Card>
        </div>

        </div>
        <PiedsPage nomEcole='Ecole du lac' adresseEcole='Gatineau - plateau' id={0}/>
        
    </div>
  )
}

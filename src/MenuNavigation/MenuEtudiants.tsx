
import { Outlet } from 'react-router-dom'

export default function MenuEtudiants() {
  return (
    <div>
        <nav>
        <ul>
            <li>Tableau de Bord</li>
            <li>Mes notes</li>
            <li>Emploi du temps</li>
            <li>Messages</li>
            <li>Inscription</li>
            <li>Mon profil</li>
            <li>Parametres</li>
            <li>Deconnexion</li>
        </ul>
    </nav>

    {/* Contenu principal de la page */}
    <main>
        <Outlet/>
    </main>

    </div>
    
    
  )
}

import { useRef } from "react";
import { NavLink, Outlet } from "react-router-dom";


export default function MenuAdministration() {

    const refBarreDeNavigation = useRef(null);

    // Fonction pour fermer le menu après un clic sur un lien de navigation
    const fermerMenu = () => {
        const bootstrapGlobal = (window as any).bootstrap;
        if (refBarreDeNavigation.current && bootstrapGlobal){
            const instanceCollapse = bootstrapGlobal.Collapse.getOrCreateInstance(refBarreDeNavigation.current);
            instanceCollapse.hide();
        }
    }


  return (
    <>
        <header>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">

                {/*Creation du bouton hamberger pour le menu sur appareils mobile*/}
                <button className='navbar-toggler' type='button' data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls='navbarSupportedContent' aria-expanded="false" aria-label='Toggle navigation'>
                    <span className='navbar-toggler-icon'></span>
                </button>

                <div className='collapse navbar-collapse' id='navbarSupportedContent' ref={refBarreDeNavigation}>
                    <ul className='navbar-nav ms-auto mb-2 mb-lg-0' onClick={fermerMenu}>
                        <li className="nav-item"><NavLink to="/admin/dashboard" className="nav-link">Tableau de Bord</NavLink></li>
                        <li className="nav-item"><NavLink to="/admin/enseignants" className="nav-link">Gestion des enseignants</NavLink>    </li>
                        <li className="nav-item"><NavLink to="/admin/etudiants" className="nav-link"> Gestion des etudiants</NavLink></li>
                        <li className="nav-item"><NavLink to="/admin/classes" className="nav-link">Gestion des classes</NavLink></li>
                        <li className="nav-item"><NavLink to="/admin/emplois-du-temps" className="nav-link">Gestion des emplois du temps</NavLink></li>
                        <li className="nav-item"><NavLink to="/admin/messages" className="nav-link">Messages</NavLink></li>
                        <li className="nav-item"><NavLink to="/admin/parametres" className="nav-link">Parametres</NavLink></li>
                        <li className="nav-item"><NavLink to="/admin/deconnexion" className="nav-link">Deconnexion</NavLink></li>
                    </ul>

                    
                </div>



                
            </nav>
        </header>
        
        {/* Contenu principal de la page */}
        <main className="container mt-5">
            <Outlet/>
        </main>
    </>
  )
}

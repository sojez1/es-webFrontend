import { createBrowserRouter } from "react-router-dom";
import Accueil from "../pages/Accueil";
import MenuEtudiants from "./MenuEtudiants";
import Inscriptions from "../pages/Etudiants/Inscriptions";
import ProfilsEtudiants from "../pages/Etudiants/ProfilsEtudiants";
import MenuAdministration from "./MenuAdministration";
import DashbordAdmin from "../pages/administrations.tsx/DashbordAdmin";
import GestionEnseignants from "../pages/administrations.tsx/GestionEnseignants";
import GestionEtudiants from "../pages/administrations.tsx/GestionEtudiants";
import GestionClasses from "../pages/administrations.tsx/GestionClasses";
import EnregistrerEcole from "../pages/EnregistrerEcole";
import Logins from "../pages/Logins";

export const MesRoutes = createBrowserRouter([
  
    // pages publiques accessibles à tous les utilisateurs
    {
        path: "/",
        element: <Accueil/>
    },
    {
        path:"newEcole",
        element:<EnregistrerEcole/>
    },
    {
        path:"login",
        element: <Logins/>
    },

    // pages privées accessibles uniquement aux étudiants
    {
        path: "/etudiant/*",
        element: <MenuEtudiants/>,
        children: [
            {
                path:"",
                element:<Inscriptions/>
            },
            {
                path:"inscriptions",
                element:<Inscriptions/>
            },
            {
                path:"profils",
                element:<ProfilsEtudiants/>
            }

        ],
    },

    // pages privées accessibles uniquement aux administrateurs de l'ecole
    {
        path: "/admin/*",
        element: <MenuAdministration/>,
        children: [
            {
                path:"",
                element:<DashbordAdmin/>
            },
            {
                path:"etudiants",
                element:<GestionEtudiants/>
            },
            {
                path:"enseignants",
                element:<GestionEnseignants/>
            },
            {
                path:"classes",
                element:<GestionClasses/>
            }
        
        ]
    }
]);
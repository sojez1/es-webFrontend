import { useState } from "react"


export default function GestionClasses() {

  const [classes, setClasses] = useState([]);


  return (
    <div>
        <p>Gestion des classes</p>

        {classes.length === 0 ? <p>Aucune classe n'est encore enregistrée</p> : <table>
            <thead>
              <tr>
                <th>Id</th>
                <th>Appelation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((classe) => (
                <tr key={1}>
                  <td>{1}</td>
                  <td>{"CM1"}</td>
                  <td>
                    <button>Modifier</button>
                    <button>Supprimer</button>
                  </td>
                </tr>
              ))}

            </tbody>
          
        </table>}
    </div>)
  
  
}

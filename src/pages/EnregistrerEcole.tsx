import { useState } from "react"
import MyTextInput from "../composants/MyTextInput"
import type { EcoleForms } from "../utilitaires/MesTypes";


export default function EnregistrerEcole() {

    const [ecole, setEcole] = useState<EcoleForms>();

    const handleEcoleChange = ()=>{

    }

    const saveEcole = ()=>{

    }
  return (
    <div>
        <p>Enregistrement d'une nouvelle ecole</p>
        <form onSubmit={saveEcole}>            
            <fieldset>
                <legend>Information sur l'ecole</legend>
                <MyTextInput required label="denomination" name="nomEcole" value={ecole.nomEcole}/>
            </fieldset>
            <fieldset>
                <legend>Information sur le promoteur</legend>
            </fieldset>
            <button type="submit">Enregistrer</button>
        </form>
    </div>
  )
}

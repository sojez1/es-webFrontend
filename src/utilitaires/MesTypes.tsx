export type EcoleForms = {
    nomEcole: string,
    adresseEcole: string
}

export type Ecoles = EcoleForms & {
    id: number
}

export type ActeurForms = {
    nom: string,
    prenom: string
    email: string,
    mot_de_passe: string,
    role: string
}

export type Administrateurs = ActeurForms & {
    id: number
}

export type EtudiantForm = ActeurForms & {

}

export type Etudiants = EtudiantForm & {
    id: number
}
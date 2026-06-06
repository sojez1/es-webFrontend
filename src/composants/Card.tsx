import { useState } from "react";
import { Link } from "react-router-dom";


type CardProps = {
    titre: string,
    description: string,
    image_url?: string,
    url_destination: string
}

export default function Card({ titre, description, image_url, url_destination }: CardProps) {

    const [isHovered, setIsHovered] = useState(false);

    const carteHoverStyle = {
        transform: 'scale(1.05)',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    };


  return (
    <Link to={url_destination} className="card-link d-flex" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} style={isHovered ? carteHoverStyle : {}}>
        <div className="card">
            {image_url ? <img src={image_url} alt="Card Image" className="card-img-top"/> : null}
            <h2 className="card-title text-primary fw-bold">{titre}</h2>
            <p className="card-text">{description}</p>
        </div>
    </Link> 
  )
}

import React, { useState } from "react";
import "./Reviews.css";

function Reviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      juego: "God of War: Ragnarök",
      autor: "Kevin G.",
      comentario:
        "Una obra maestra de acción y narrativa. Impresionante visualmente.",
      puntuacion: 10,
      imagen:
        "https://cdn.akamai.steamstatic.com/steam/apps/2322010/header.jpg",
    },
    {
      id: 2,
      juego: "Red Dead Redemption 2",
      autor: "Laura M.",
      comentario: "El mejor mundo abierto que he jugado. Historia conmovedora.",
      puntuacion: 9,
      imagen:
        "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",
    },
  ]);

  const [nuevoReview, setNuevoReview] = useState({
    juego: "",
    autor: "",
    comentario: "",
    puntuacion: "",
    imagen: "",
  });

  const handleChange = (e) => {
    setNuevoReview({ ...nuevoReview, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nuevoReview.juego || !nuevoReview.autor || !nuevoReview.comentario)
      return;

    setReviews([
      ...reviews,
      {
        ...nuevoReview,
        id: Date.now(),
        puntuacion: Number(nuevoReview.puntuacion),
      },
    ]);

    setNuevoReview({
      juego: "",
      autor: "",
      comentario: "",
      puntuacion: "",
      imagen: "",
    });
  };

  const handleDelete = (id) => {
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <div className="reviews-container">
      <h1 className="reviews-title">📝 Reseñas de Juegos</h1>

      {/* Formulario para agregar reseña */}
      <form className="review-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="juego"
          placeholder="Nombre del juego"
          value={nuevoReview.juego}
          onChange={handleChange}
        />
        <input
          type="text"
          name="autor"
          placeholder="Tu nombre"
          value={nuevoReview.autor}
          onChange={handleChange}
        />
        <textarea
          name="comentario"
          placeholder="Escribe tu opinión"
          value={nuevoReview.comentario}
          onChange={handleChange}
        />
        <input
          type="number"
          name="puntuacion"
          placeholder="Puntuación (1-10)"
          value={nuevoReview.puntuacion}
          onChange={handleChange}
        />
        <input
          type="text"
          name="imagen"
          placeholder="URL de la imagen (opcional)"
          value={nuevoReview.imagen}
          onChange={handleChange}
        />
        <button type="submit">Agregar Reseña</button>
      </form>

      {/* Lista de reseñas */}
      <div className="reviews-list">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            {review.imagen && <img src={review.imagen} alt={review.juego} />}
            <h3>{review.juego}</h3>
            <p className="review-author">Por: {review.autor}</p>
            <p>{review.comentario}</p>
            <p>⭐ {review.puntuacion}/10</p>
            <button
              className="delete-btn"
              onClick={() => handleDelete(review.id)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;

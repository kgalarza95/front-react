import React from "react";
import "./Home.css";

function Home() {
  const juegosDestacados = [
    {
      id: 1,
      titulo: "The Legend of Zelda: Tears of the Kingdom",
      genero: "Aventura",
      horasJugadas: 120,
      puntuacion: 5,
      imagen:
        "https://cdn.akamai.steamstatic.com/steam/apps/2395210/header.jpg",
    },
    {
      id: 2,
      titulo: "Elden Ring",
      genero: "Acción RPG",
      horasJugadas: 90,
      puntuacion: 4.5,
      imagen:
        "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",
    },
    {
      id: 3,
      titulo: "Hollow Knight",
      genero: "Metroidvania",
      horasJugadas: 60,
      puntuacion: 5,
      imagen: "https://cdn.akamai.steamstatic.com/steam/apps/367520/header.jpg",
    },
  ];
  return (
    <div className="home-container">
      <h1 className="home-title">🎮 Bienvenido a GameTracker</h1>
      <p className="home-subtitle">
        Organiza, reseña y explora tus videojuegos favoritos.
      </p>

      <h2 className="home-section-title">Juegos destacados</h2>

      <div className="games-grid">
        {juegosDestacados.map((juego) => (
          <div className="game-card" key={juego.id}>
            <img src={juego.imagen} alt={juego.titulo} className="game-image" />
            <h3 className="game-title">{juego.titulo}</h3>
            <p className="game-genre">Género: {juego.genero}</p>
            <p className="game-hours">Horas jugadas: {juego.horasJugadas}</p>
            <p className="game-rating">⭐ {juego.puntuacion}/5</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;

import React, { useState } from "react";
import "./Library.css";
import GameCard from "./GameCard";
import GameForm from "./GameForm";

function Library() {
  //datos mockeados
  const [games, setGames] = useState([
    {
      id: 1,
      title: "God of War: Ragnarök",
      genre: "Acción / Aventura",
      completed: true,
      hoursPlayed: 85,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/2322010/header.jpg",
    },
    {
      id: 2,
      title: "Red Dead Redemption 2",
      genre: "Mundo Abierto",
      completed: false,
      hoursPlayed: 45,
      image: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",
    },
  ]);

  const [editingGame, setEditingGame] = useState(null);

  // 🔹 Crear o actualizar un juego
  const handleSaveGame = (game) => {
    if (editingGame) {
      // Editar
      setGames((prev) =>
        prev.map((g) => (g.id === editingGame.id ? { ...game, id: g.id } : g))
      );
      setEditingGame(null);
    } else {
      // Agregar
      const newGame = { ...game, id: Date.now() };
      setGames((prev) => [...prev, newGame]);
    }
  };

  // 🔹 Eliminar un juego
  const handleDeleteGame = (id) => {
    setGames((prev) => prev.filter((game) => game.id !== id));
  };

  // 🔹 Iniciar edición
  const handleEditGame = (game) => {
    setEditingGame(game);
  };

  return (
    <div className="library-container">
      <h1 className="library-title">🎮 Mi Biblioteca de Juegos</h1>

      <GameForm onSave={handleSaveGame} editingGame={editingGame} />

      <div className="library-grid">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            onEdit={handleEditGame}
            onDelete={handleDeleteGame}
          />
        ))}
      </div>
    </div>
  );
}

export default Library;

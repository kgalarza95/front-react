import React from "react";
import "./GameCard.css";

function GameCard({ game, onEdit, onDelete }) {
  return (
    <div className="game-card">
      <img src={game.image} alt={game.title} className="game-image" />
      <h3>{game.title}</h3>
      <p>🎮 Género: {game.genre}</p>
      <p>⏱️ Horas jugadas: {game.hoursPlayed}</p>
      <p className={game.completed ? "completed" : "pending"}>
        {game.completed ? "✅ Completado" : "🕹️ En progreso"}
      </p>
      <div className="game-actions">
        <button className="edit-btn" onClick={() => onEdit(game)}>
          ✏️ Editar
        </button>
        <button className="delete-btn" onClick={() => onDelete(game.id)}>
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
}

export default GameCard;

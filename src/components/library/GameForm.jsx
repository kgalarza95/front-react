import React, { useEffect, useState } from "react";
import "./GameForm.css";

function GameForm({ onSave, editingGame }) {
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    completed: false,
    hoursPlayed: 0,
    image: "",
  });

  useEffect(() => {
    if (editingGame) {
      setFormData(editingGame);
    }
  }, [editingGame]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ title: "", genre: "", completed: false, hoursPlayed: 0, image: "" });
  };

  return (
    <form className="game-form" onSubmit={handleSubmit}>
      <h2>{editingGame ? "Editar Juego" : "Agregar Juego"}</h2>

      <input
        type="text"
        name="title"
        placeholder="Título del juego"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="genre"
        placeholder="Género"
        value={formData.genre}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="hoursPlayed"
        placeholder="Horas jugadas"
        value={formData.hoursPlayed}
        onChange={handleChange}
      />

      <input
        type="text"
        name="image"
        placeholder="URL de la imagen"
        value={formData.image}
        onChange={handleChange}
      />

      <label>
        <input
          type="checkbox"
          name="completed"
          checked={formData.completed}
          onChange={handleChange}
        />
        Completado
      </label>

      <button type="submit" className="save-btn">
        💾 {editingGame ? "Guardar Cambios" : "Agregar"}
      </button>
    </form>
  );
}

export default GameForm;

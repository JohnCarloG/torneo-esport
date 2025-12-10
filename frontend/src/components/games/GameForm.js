import React, { useState, useEffect } from 'react';
import { createGame, updateGame } from '../../services/api';

function GameForm({ onSuccess, gameToEdit, clearEdit }) {
  const [formData, setFormData] = useState({
    nome: '',
    obiettivo: '',
  });
  const [error, setError] = useState(null);
  const isEditing = !!gameToEdit;

  useEffect(() => {
    if (isEditing) {
      setFormData({
        nome: gameToEdit.nome,
        obiettivo: gameToEdit.obiettivo,
      });
    } else {
      setFormData({
        nome: '',
        obiettivo: '',
      });
    }
  }, [gameToEdit, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      if (isEditing) {
        await updateGame(gameToEdit.id_gioco, formData);
      } else {
        await createGame(formData);
      }
      onSuccess();
    } catch (err) {
      setError('Errore durante il salvataggio del gioco.');
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{isEditing ? 'Modifica Gioco' : 'Crea Nuovo Gioco'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome</label>
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Nome del gioco"
            required
          />
        </div>
        <div className="form-group">
          <label>Obiettivo</label>
          <textarea
            name="obiettivo"
            value={formData.obiettivo}
            onChange={handleChange}
            placeholder="Obiettivo del gioco"
            rows="3"
          />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="form-actions">
          <button type="submit" className="primary">{isEditing ? 'Aggiorna' : 'Crea'}</button>
          {isEditing && <button type="button" onClick={clearEdit} className="secondary">Annulla</button>}
        </div>
      </form>
    </div>
  );
}

export default GameForm;

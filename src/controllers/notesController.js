const notesModel = require('../models/notesModels')

// Obtener todas las notas
const getAllNotes = (request, response) => {
  try {
    const notes = notesModel.getAll()
    response.json(notes)
  } catch (error) {
    response.status(500).json({ error: 'Error al obtener notas' })
  }
}

// Obtener nota por ID
const getNoteById = (request, response) => {
  try {
    const id = Number(request.params.id)
    const note = notesModel.getById(id)
    
    if (note) {
      response.json(note)
    } else {
      response.status(404).json({ error: 'Nota no encontrada' })
    }
  } catch (error) {
    response.status(500).json({ error: 'Error al obtener nota' })
  }
}

// Crear nueva nota
const createNote = (request, response) => {
  try {
    const { content, important } = request.body
    
    if (!content || content.trim() === '') {
      return response.status(400).json({ error: 'El contenido es requerido' })
    }
    
    const newNote = notesModel.create({ content, important })
    response.status(201).json(newNote)
  } catch (error) {
    response.status(500).json({ error: 'Error al crear nota' })
  }
}

// Eliminar nota
const deleteNote = (request, response) => {
  try {
    const id = Number(request.params.id)
    const deleted = notesModel.delete(id)
    
    if (deleted) {
      response.status(204).end()
    } else {
      response.status(404).json({ error: 'Nota no encontrada' })
    }
  } catch (error) {
    response.status(500).json({ error: 'Error al eliminar nota' })
  }
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  deleteNote
}
const e = require("express")

// Modelo de datos (acceso a la memoria)
let notes = [
  {
    id: 1,
    content: 'HTML es fácil',
    date: '2024-06-10T17:30:31.098Z',
    important: true
  },
  {
    id: 2,
    content: 'Aprendiendo node y react',
    date: '2024-06-10T18:39:34.091Z',
    important: false
  }
]

// Funciones de acceso a datos
const notesModel = {
  getAll: () => notes,
  
  getById: (id) => {
    return notes.find(note => note.id === id)
  },
  
  create: (noteData) => {
    const ids = notes.map(note => note.id)
    const maxId = Math.max(...ids, 0)
    
    const newNote = {
      id: maxId + 1,
      content: noteData.content,
      important: noteData.important || false,
      date: new Date().toISOString()
    }
    
    notes = [...notes, newNote]
    return newNote
  },
  
  delete: (id) => {
    const initialLength = notes.length
    notes = notes.filter(note => note.id !== id)
    return notes.length < initialLength
  }
}

module.exports = notesModel
const express = require('express')
const router = express.Router()
const notesController = require('../controllers/notesController')

// GET /api/notes
router.get('/', notesController.getAllNotes)

// GET /api/notes/:id
router.get('/:id', notesController.getNoteById)

// POST /api/notes
router.post('/', notesController.createNote)

// DELETE /api/notes/:id
router.delete('/:id', notesController.deleteNote)

module.exports = router
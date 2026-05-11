require('dotenv').config()
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const fs = require('fs')
const path = require('path')
const aiRoutes = require('./routes/ai')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

const DB_FILE = path.join(__dirname, 'db.json')
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ resumes: [] }))
}

const getDB = () => JSON.parse(fs.readFileSync(DB_FILE))
const saveDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))

app.use('/api/ai', aiRoutes)

app.post('/api/resume/save', (req, res) => {
  try {
    const db = getDB()
    const resume = { ...req.body, _id: Date.now().toString(), createdAt: new Date() }
    db.resumes.push(resume)
    saveDB(db)
    res.json({ message: 'Resume saved!', id: resume._id })
  } catch (error) {
    res.status(500).json({ error: 'Failed to save resume' })
  }
})

app.get('/api/resume/all', (req, res) => {
  try {
    const db = getDB()
    res.json(db.resumes.reverse())
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resumes' })
  }
})

app.get('/api/resume/:id', (req, res) => {
  try {
    const db = getDB()
    const resume = db.resumes.find(r => r._id === req.params.id)
    if (!resume) return res.status(404).json({ error: 'Resume not found' })
    res.json(resume)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resume' })
  }
})

app.delete('/api/resume/:id', (req, res) => {
  try {
    const db = getDB()
    db.resumes = db.resumes.filter(r => r._id !== req.params.id)
    saveDB(db)
    res.json({ message: 'Resume deleted!' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete resume' })
  }
})

app.get('/', (req, res) => {
  res.json({ message: 'AI Resume Builder Backend is running!' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
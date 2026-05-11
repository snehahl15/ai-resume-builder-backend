const express = require('express')
const router = express.Router()
const Resume = require('../models/Resume')

router.post('/save', async (req, res) => {
  try {
    const resume = new Resume(req.body)
    const saved = await resume.save()
    res.json({ message: 'Resume saved!', id: saved._id })
  } catch (error) {
    res.status(500).json({ error: 'Failed to save resume' })
  }
})

router.get('/all', async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 })
    res.json(resumes)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resumes' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id)
    if (!resume) return res.status(404).json({ error: 'Resume not found' })
    res.json(resume)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resume' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Resume.findByIdAndDelete(req.params.id)
    res.json({ message: 'Resume deleted!' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete resume' })
  }
})

module.exports = router
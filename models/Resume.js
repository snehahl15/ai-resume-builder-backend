const mongoose = require('mongoose')

const ResumeSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  linkedin: String,
  role: String,
  summary: String,
  experience: [
    {
      title: String,
      company: String,
      dates: String,
      location: String,
      description: String
    }
  ],
  skills: [String],
  degree: String,
  institution: String,
  year: String,
  cgpa: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model('Resume', ResumeSchema)
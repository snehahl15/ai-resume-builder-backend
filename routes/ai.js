const express = require('express')
const axios = require('axios')

const router = express.Router()

const GEMINI_API_KEY = process.env.GEMINI_API_KEY

console.log("API KEY:", GEMINI_API_KEY)

async function callGemini(prompt) {
  try {

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ]
      }
    )

    const text =
      response.data.candidates[0].content.parts[0].text

    const clean =
      text.replace(/```json|```/g, '').trim()

    return JSON.parse(clean)

  } catch (err) {

    console.log('Gemini FULL ERROR:')
    console.log(err.response?.data)
    console.log(err.message)

    return null
  }
}

router.post('/summary', async (req, res) => {

  try {

    const { role } = req.body

    const result = await callGemini(
      `Write 3 professional resume summary options for a ${role}. Return ONLY a JSON array of strings.`
    )

    if (result) {

      res.json({
        suggestions: result
      })

    } else {

      res.json({
        suggestions: [
          `Results-driven ${role} with strong technical skills.`,
          `Motivated ${role} skilled in solving complex problems.`,
          `Detail-oriented ${role} passionate about innovation.`
        ]
      })
    }

  } catch (error) {

    console.log(error)

    res.status(500).json({
      error: 'Failed to generate summary'
    })
  }
})

router.post('/skills', async (req, res) => {

  try {

    const { role } = req.body

    const result = await callGemini(
      `List top 10 skills for a ${role}. Return ONLY a JSON array.`
    )

    if (result) {

      res.json({
        suggestions: result
      })

    } else {

      res.json({
        suggestions: [
          'Communication',
          'Leadership',
          'Problem Solving',
          'Teamwork',
          'JavaScript',
          'Node.js',
          'React',
          'MongoDB',
          'Express.js',
          'Git'
        ]
      })
    }

  } catch (error) {

    console.log(error)

    res.status(500).json({
      error: 'Failed to generate skills'
    })
  }
})

router.post('/project', async (req, res) => {

  try {

    const { title, technologies, role } = req.body

    const result = await callGemini(
      `Write 3 project descriptions for "${title}" using ${technologies} for a ${role}. Return ONLY a JSON array.`
    )

    if (result) {

      res.json({
        suggestions: result
      })

    } else {

      res.json({
        suggestions: [
          `Developed ${title} using ${technologies} with scalable architecture.`,
          `Built ${title} focusing on performance and responsive UI.`,
          `Created ${title} with modern technologies and clean code practices.`
        ]
      })
    }

  } catch (error) {

    console.log(error)

    res.status(500).json({
      error: 'Failed to generate project'
    })
  }
})
router.post('/score', async (req, res) => {
  try {
    const { name, role, summary, skills, experience } = req.body
    const result = await callGemini(
      `Score this resume out of 100 and give 3 short improvement tips. Name: ${name}, Role: ${role}, Summary: ${summary}, Skills: ${skills?.join(', ')}, Experience: ${experience?.map(e => e.title).join(', ')}. Return ONLY a JSON object like: {"score": 75, "tips": ["tip1", "tip2", "tip3"]}. No markdown, no extra text.`
    )
    if (result) {
      res.json(result)
    } else {
      res.json({ score: 70, tips: ['Add more skills', 'Improve your summary', 'Add more experience details'] })
    }
  } catch (error) {
    res.json({ score: 70, tips: ['Add more skills', 'Improve your summary', 'Add more experience details'] })
  }
})
router.post('/coverletter', async (req, res) => {
  try {
    const { name, role, summary, skills } = req.body
    const result = await callGemini(
      `Write a professional cover letter for ${name || 'the applicant'} applying for ${role} position. Summary: ${summary || 'experienced professional'}. Skills: ${skills?.join(', ') || 'various skills'}. Keep it 3 paragraphs, professional and convincing. Return only the cover letter text, no extra formatting.`
    )
    if (result && typeof result === 'string') {
      res.json({ letter: result })
    } else {
      res.json({ letter: `Dear Hiring Manager,\n\nI am writing to express my interest in the ${role} position. With my background and skills in ${skills?.join(', ')}, I am confident I would be a valuable addition to your team.\n\nI have developed strong expertise in my field and am passionate about delivering high-quality results. I look forward to the opportunity to contribute to your organization.\n\nThank you for considering my application.\n\nSincerely,\n${name}` })
    }
  } catch (error) {
    res.json({ letter: `Dear Hiring Manager,\n\nI am writing to express my interest in the ${role} position.\n\nThank you for considering my application.\n\nSincerely,\n${name}` })
  }
})

module.exports = router
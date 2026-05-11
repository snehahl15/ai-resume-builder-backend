const axios = require('axios')
require('dotenv').config()

axios.post(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
  { contents: [{ parts: [{ text: 'Say hello in one word' }] }] }
).then(r => {
  console.log('SUCCESS:', r.data.candidates[0].content.parts[0].text)
}).catch(e => {
  console.log('ERROR:', e.response?.status, e.message)
})
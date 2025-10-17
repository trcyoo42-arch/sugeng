const express = require('express')
const app = express()
const port = 1111

app.get('/', (req, res) => {
  res.send('Hello Teman-teman!')
})

app.listen(port, '0.0.0.0', () => {
  console.log(`Example app listening on port ${port}`)
})


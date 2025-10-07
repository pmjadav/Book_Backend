const express = require('express')
const app = express()

app.get('/', (req, res) => res.send('Hello World!'))

app.get('/greet/:name', (req, res) => {
    let name = req.params.name || 'Guest'
    res.send('Hello ' + name + '!')
})

app.listen(3000, () => console.log('Server ready'))
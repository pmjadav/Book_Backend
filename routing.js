const express = require('express')
const app = express()
const router = express.Router()

router.get('/', (req, res) => {
    res.send('GET request received.')
})

router.post('/', (req, res) => {
    res.send('POST request received.')
})

router.put('/', (req, res) => {
    res.send('PUT request received.')
})

router.delete('/', (req, res) => {
    res.send('DELETE request received.')
})

app.use('/', router)

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})
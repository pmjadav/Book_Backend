const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.send('List of users')
})

router.get('/:id', (req, res) => {
    const userId = req.params.id
    res.send(`User with ID ${userId}`)
})

router.post('/', (req, res) => {
    res.send('User created.')
})

module.exports = router
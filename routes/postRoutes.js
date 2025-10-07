const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.send('List of posts')
})

router.get('/:id', (req, res) => {
    const postId = req.params.id
    res.send(`Post with ID ${postId}`)
})

router.post('/', (req, res) => {
    res.send('Post created.')
})

module.exports = router
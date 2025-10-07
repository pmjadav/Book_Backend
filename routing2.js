const express = require('express')
const userRoutes = require('./routes/userroutes.js')
const postRoutes = require('./routes/postroutes.js')

const app = express()

app.use('/users', userRoutes)
app.use('/posts', postRoutes)

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})
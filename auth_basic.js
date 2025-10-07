const express = require('express')
const bodyParser = require('body-parser')

const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))

const auth = (req, res, next) => {
    if (req.body.isAuth == true) {
        next()
    } else {
        res.send('You are not authorized.')
    }
}

app.use(auth)

app.post('/', (req, res) => {
    res.send("Welcome!")
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})


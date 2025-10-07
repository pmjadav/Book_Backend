const express = require('express')
const bodyParser = require('body-parser')
const userRoute = require('./routes/userroutes.js')

const app = express()

const router = express.Router()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))

const auth = (req, res, next) => {
    if (req.body.isAuth == true) {
        next()
    } else {
        res.status(401).send('You are not authorized!')
    }
}

app.use('/user', auth, userRoute)

app.get('/', (req, res) => {
    res.send('Hello World')
})
// app.use(auth)

// app.post('/', (req, res) => {
//     res.send("Welcome!")
// })

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})


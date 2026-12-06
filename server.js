const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const userRoute = require('./routes/saloonUserRoutes')

const app = express()

dotenv.config()

app.use(express.json())
app.use('/saloonUser/', userRoute)

mongoose.connect(process.env.MONGODB_URL).then(() => {
  console.log('Mongo DataBase Connected successfully...')
})

app.listen(3000, () => {
  console.log('Server Running at port: 3000')
})

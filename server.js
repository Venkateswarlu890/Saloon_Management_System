const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const cors = require('cors')
const userRoute = require('./routes/saloonRoutes')

const app = express()
app.use(express.json())

dotenv.config()

app.use(express.json())
app.use(
  cors({
    origin: `https://localhost: ${process.env.PORT}`,
  }),
)
app.use('/saloon/', userRoute)

mongoose.connect(process.env.MONGODB_URL).then(() => {
  console.log('MongoDB Connected successfully...')
})

app.listen(process.env.PORT, () => {
  console.log(`Server Running at port: ${process.env.PORT}`)
})

module.exports = app

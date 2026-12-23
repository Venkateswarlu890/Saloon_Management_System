const saloonUser = require('../models/saloonUsers')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// create a saloon user Schema
const registerUser = async (req, res) => {
  try {
    const {userName, email, password, role, phone, isActive} = req.body
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new saloonUser({
      userName,
      email,
      password: hashedPassword,
      role,
      phone,
      isActive,
    })
    const userSaved = await user.save()
    res.status(201).json(userSaved)
  } catch (err) {
    console.log(err)
    res.status(400).json({Message: err.Message})
  }
}

// Login a Saloon User
const loginUser = async (req, res) => {
  const {email, password} = req.body
  const user = await saloonUser.findOne({email})
  if (!user) {
    return res.status(400).json('Invalid credentials.')
  }
  const isPasswordMatch = await bcrypt.compare(password, user.password)
  if (!isPasswordMatch) {
    return res.status(400).json("Password doesn't Match.")
  }
  const jwtToken = await jwt.sign(
    {username: user.username},
    process.env.JWT_SECRET,
    {
      expiresIn: '3h',
    },
  )
  res.send({jwtToken})
}

module.exports = {registerUser, loginUser}

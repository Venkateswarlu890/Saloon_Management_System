const saloonUser = require('../models/saloonUsers')
const saloonService = require('../models/saloonServices')

// create a user Schema
const createUser = async (req, res) => {
  try {
    const {userName, email, password, role, phone, isActive} = req.body
    const user = new saloonUser({
      userName,
      email,
      password,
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

// creating a saloon service

const createSaloonServices = async (req, res) => {
  try {
    const {name, description, durationMinutes, price, isActive} = req.body
    const service = new saloonService({
      name,
      description,
      durationMinutes,
      price,
      isActive,
    })
    const serviceSaved = await service.save()
    res.status(201).json(serviceSaved)
  } catch (err) {
    console.log(err)
    res.status(400).json({Message: err.Message})
  }
}

module.exports = {createUser, createSaloonServices}

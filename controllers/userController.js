const saloonUser = require('../models/saloonUsers')
const saloonService = require('../models/saloonServices')
const saloonStylist = require('../models/saloonStylist')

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
    const {
      name,
      category,
      description,
      imageUrl,
      price,
      durationMin,
      featured,
      activeAt,
    } = req.body

    const service = new saloonService({
      name,
      category,
      description,
      imageUrl,
      price,
      durationMin,
      featured,
      activeAt,
    })
    const serviceSaved = await service.save()
    res.status(201).json(serviceSaved)
  } catch (err) {
    console.log(err)
    res.status(400).json({Message: err.Message})
  }
}

// creating a saloon Stylish

const createSaloonStylist = async (req, res) => {
  try {
    const {user, bio, experienceYears, imageUrl, isActive} = req.body
    const service = new saloonStylist({
      user,
      bio,
      experienceYears,
      imageUrl,
      isActive,
    })
    const serviceSaved = await service.save()
    res.status(201).json(serviceSaved)
  } catch (err) {
    console.log(err)
    res.status(400)
    res.json({message: err.message})
  }
}

module.exports = {createUser, createSaloonServices, createSaloonStylist}

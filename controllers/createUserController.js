const saloonUser = require('../models/saloonUsers')

// create a saloon user Schema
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

// Get All Saloon users
const getAllUsers = async (req, res) => {
  try {
    const users = await saloonUser.find()
    res.status(200).json({
      count: users.length,
      users,
    })
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

// Get saloon user by ID
const getUserById = async (req, res) => {
  try {
    const user = await saloonUser.findById(req.params.id)

    if (!user) {
      return res.status(404).json({message: 'User not found'})
    }

    res.status(200).json(user)
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

// Update saloon user id and update the details
const updateUser = async (req, res) => {
  try {
    const user = await saloonUser.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })

    if (!user) {
      return res.status(404).json({message: 'User not found'})
    }

    res.status(200).json(user)
  } catch (err) {
    res.status(400).json({message: err.message})
  }
}

// Delete the User by saloon user id
const deleteUser = async (req, res) => {
  try {
    const user = await saloonUser.findByIdAndDelete(req.params.id)

    if (!user) {
      return res.status(404).json({message: 'User not found'})
    }

    res.status(200).json({message: 'User deleted successfully'})
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

module.exports = {createUser, getAllUsers, getUserById, updateUser, deleteUser}

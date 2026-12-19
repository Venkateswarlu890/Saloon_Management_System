const express = require('express')
const router = express.Router()

// Showing controller by saloon Users
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/createUserController')

// Showing controller by saloon Services
const createSaloonServices = require('../controllers/createServiceController')

// Showing controller by saloon Stylists
const createSaloonStylist = require('../controllers/createStylistController')

// Showing routes by saloon Users
router.post('/add-user/', createUser)
router.get('/users/', getAllUsers)
router.get('/users/:id', getUserById)
router.put('/users/:id', updateUser)
router.delete('/users/:id', deleteUser)

// Showing routes All Services
router.post('/add-service/', createSaloonServices)

// Showing Routes All Stylists
router.post('/add-stylist/', createSaloonStylist)

module.exports = router

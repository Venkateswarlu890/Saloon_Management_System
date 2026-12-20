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
const {
  createSaloonServices,
  getAllServices,
  getServiceById,
  updateServiceById,
  deleteServiceById,
} = require('../controllers/createServiceController')

// Showing controller by saloon Stylists
const {
  createSaloonStylist,
  getAllSaloonStylist,
  getSaloonStylishById,
  updateSaloonStylish,
  deleteSaloonStylist,
} = require('../controllers/createStylistController')

// Showing routes by saloon Users
router.post('/add-user/', createUser)
router.get('/users/', getAllUsers)
router.get('/users/:id', getUserById)
router.put('/users/:id', updateUser)
router.delete('/users/:id', deleteUser)

// Showing routes All Services
router.post('/add-service/', createSaloonServices)
router.get('/service/', getAllServices)
router.get('/service/:id', getServiceById)
router.put('/service/:id', updateServiceById)
router.delete('/service/:id', deleteServiceById)

// Showing Routes All Stylists
router.post('/add-stylist/', createSaloonStylist)
router.get('/stylists/', getAllSaloonStylist)
router.get('/stylists/:id', getSaloonStylishById)
router.put('/stylists/:id', updateSaloonStylish)
router.delete('/stylists/:id', deleteSaloonStylist)

module.exports = router

const express = require('express')
const router = express.Router()

// Showing controller by saloon Users
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/createUserController')

const {registerUser, loginUser} = require('../controllers/authController')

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

// Token Authorization and RABC
const authenticateToken = require('../middlewares/authenticateToken')
const authorizeRoles = require('../middlewares/roleAuthorization')

// Showing routes by saloon Users
router.post('/Register/', registerUser)
router.post('/Login/', loginUser)
router.get('/users/', getAllUsers)
router.get('/users/:id', getUserById)
router.put('/users/:id', updateUser)
router.delete('/users/:id', deleteUser)

// Showing routes All Services
router.post(
  '/add-service/',
  authenticateToken,
  authorizeRoles(['Admin']),
  createSaloonServices,
)
router.get('/service/', authenticateToken, getAllServices)
router.get('/service/:id', authenticateToken, getServiceById)
router.put('/service/:id', authenticateToken, updateServiceById)
router.delete('/service/:id', authenticateToken, deleteServiceById)

// Showing Routes All Stylists
router.post('/add-stylist/', authenticateToken, createSaloonStylist)
router.get('/stylists/', authenticateToken, getAllSaloonStylist)
router.get('/stylists/:id', authenticateToken, getSaloonStylishById)
router.put('/stylists/:id', authenticateToken, updateSaloonStylish)
router.delete('/stylists/:id', authenticateToken, deleteSaloonStylist)

module.exports = router

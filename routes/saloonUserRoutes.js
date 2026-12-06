const express = require('express')
const router = express.Router()

const {
  createUser,
  createSaloonServices,
} = require('../controllers/userController')

router.post('/add-user/', createUser)
router.post('/add-service/', createSaloonServices)

module.exports = router

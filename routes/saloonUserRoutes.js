const express = require('express')
const router = express.Router()

const {
  createUser,
  createSaloonServices,
  createSaloonStylist,
} = require('../controllers/userController')

router.post('/add-user/', createUser)
router.post('/add-service/', createSaloonServices)
router.post('/add-stylist/', createSaloonStylist)

module.exports = router

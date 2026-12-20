const saloonStylist = require('../models/saloonStylist')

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
//showing all stylists to the user

const getAllSaloonStylist = async (req, res) => {
  try {
    const stylists = await saloonStylist.find()
    res.status(200).json({count: stylists.length, stylists})
  } catch (err) {
    console.log(err)
    res.status(400)
    res.json({message: err.message})
  }
}

// showing stylish based on the Id

const getSaloonStylishById = async (req, res) => {
  try {
    const stylists = await saloonStylist.findById(req.params.id)
    if (!stylists) {
      res.status(404).json({message: 'Stylish Not Found'})
    }
    res.status(200).json(stylists)
  } catch (err) {
    console.log(err)
    res.status(404)
    res.json({message: err.message})
  }
}

// Update saloon user id and update the details
const updateSaloonStylish = async (req, res) => {
  try {
    const stylist = await saloonStylist.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      },
    )

    if (!stylist) {
      res.status(404).json({message: 'Stylist not found'})
    }

    res.status(200).json(user)
  } catch (err) {
    res.status(400).json({message: err.message})
  }
}

// Delete the User by saloon user id
const deleteSaloonStylist = async (req, res) => {
  try {
    const stylist = await saloonStylist.findByIdAndDelete(req.params.id)

    if (!stylist) {
      return res.status(404).json({message: 'Stylist not found'})
    }

    res.status(200).json({message: 'Stylist deleted successfully'})
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

module.exports = {
  createSaloonStylist,
  getAllSaloonStylist,
  getSaloonStylishById,
  updateSaloonStylish,
  deleteSaloonStylist,
}

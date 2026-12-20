const saloonService = require('../models/saloonServices')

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

// Get All Saloon services
const getAllServices = async (req, res) => {
  try {
    const service = await saloonService.find()
    res.status(200).json({
      count: service.length,
      service,
    })
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

// Get saloon service by ID
const getServiceById = async (req, res) => {
  try {
    const service = await saloonService.findById(req.params.id)

    if (!service) {
      return res.status(404).json({message: 'Service not found'})
    }

    res.status(200).json(service)
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

// Update saloon user id and update the details
const updateServiceById = async (req, res) => {
  try {
    const service = await saloonService.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      },
    )

    if (!service) {
      res.status(404).json({message: 'Service not found'})
    }

    res.status(200).json(user)
  } catch (err) {
    res.status(400).json({message: err.message})
  }
}

// Delete the User by saloon user id
const deleteServiceById = async (req, res) => {
  try {
    const service = await saloonService.findByIdAndDelete(req.params.id)

    if (!service) {
      res.status(404).json({message: 'Service not found'})
    }

    res.status(200).json({message: 'Service deleted successfully'})
  } catch (err) {
    res.status(500).json({message: err.message})
  }
}

module.exports = {
  createSaloonServices,
  getAllServices,
  getServiceById,
  updateServiceById,
  deleteServiceById,
}

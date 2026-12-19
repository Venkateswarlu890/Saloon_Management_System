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
module.exports = createSaloonServices

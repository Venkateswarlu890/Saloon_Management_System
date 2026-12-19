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

module.exports = createSaloonStylist

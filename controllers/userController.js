const saloonUser = require('../models/saloonUsers')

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

module.exports = {createUser}

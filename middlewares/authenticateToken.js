const jwt = require('jsonwebtoken')

const authenticateToken = (req, res, next) => {
  console.log('JWT Token Sign and Verified Here and moved to RABC')
  const authHeader = req.header('Authorization')
  const token = authHeader?.split(' ')[1]
  if (!token) {
    return res.status(401).json({message: 'Access Denied: No Token Provided'})
  }
  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) {
      const msg =
        err.name === 'TokenExpiredError' ? 'Token Expired' : 'Invalid Token'
      return res
        .status(err.name === 'TokenExpiredError' ? 401 : 403)
        .json({message: msg})
    }
    req.user = payload
    next()
  })
}

module.exports = authenticateToken

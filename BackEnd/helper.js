const jwt = require('jsonwebtoken');
const User = require('./models/RegisterModel')

const VerifyUser = async (req,res,next)=>{
const {token}=req.cookies
if (!token) {
    return res.status(401).json({
        message: "Please Login first"
    });
}
const decodedData = await jwt.verify(token,process.env.JWT_TOKEN);
 req.user = await User.findById(decodedData.id)
next()
}
module.exports = VerifyUser;
const RegisterModel = require('../models/RegisterModel')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Register  = async (req,res)=>{

    const{username,email,password,role}= req.body;
    try{
        const responce = await RegisterModel.create({
username,
email,
password,
role
        });
        const token = responce.getJwtToken()
        
        res.status(200).json({
            responce,
            success:true,
            token
        })
    }
    catch(error){
res.status(400).json({message:error.message})
    }
}

const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await RegisterModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_TOKEN,
            { expiresIn: process.env.JWT_EXPIRES }
        );
         res.cookie("token", token, {
            httpOnly: true,
            maxAge: 15 * 60 * 1000
        });


        res.status(200).json({
            success: true,
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const DisplayUser = async (req,res)=>{
try{
    const diplaydata = await RegisterModel.find();
    res.status(200).json(diplaydata)
}
catch(error){
    res.status(400).json({message:error.message})
}

}

module.exports = {Register,Login,DisplayUser}
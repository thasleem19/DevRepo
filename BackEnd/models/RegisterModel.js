const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const RegisterSchema = new mongoose.Schema({

    username: {
        type: String,
        required: [true, "Please enter the username"]
    },

    password: {
        type: String,
        required: [true, "Please enter the password"],
        maxLength: [12, "Length should be below 12 characters"],
        minLength: [3, "Length should be above 3 characters"]
    },

    email: {
        type: String,
        required: [true, "Please enter the email"],
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },

    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    }

});

RegisterSchema.pre("save", async function(){
    if(!this.isModified("password")){
        return 
    }
        this.password = await bcrypt.hash(this.password,10);
})
RegisterSchema.methods.getJwtToken = function(){
return jwt.sign({id:this._id},process.env.JWT_TOKEN,{
    expiresIn:process.env.JWT_EXPIRES,
})
}
module.exports = mongoose.model('Register', RegisterSchema);
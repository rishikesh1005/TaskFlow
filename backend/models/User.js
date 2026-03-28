const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const UserSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    unique: true, 
    required: true,
    validate(value){
        if(!validator.isEmail(value)){
            throw new Error("Enter Valid EmailId")
        }
    } 
  },
  password: { 
    type: String, 
    required: true,
    validate(value){
        if(!validator.isStrongPassword(value)){
            throw new Error("Password not strong!!!")
        }
    } 
  },
  role: { 
    type: String, 
    enum: ['user', 'admin'], 
    default: 'user' 
  }
},{
    timestamps:true,
});

UserSchema.pre('save', async function() {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  
});

module.exports = mongoose.model('User', UserSchema);
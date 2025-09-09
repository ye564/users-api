import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    maxlength: 40, 
    trim: true 
  },
  firstName: { 
    type: String, 
    required: true, 
    maxlength: 40, 
    trim: true 
  },
  secondName: { 
    type: String, 
    maxlength: 40, 
    trim: true 
  },
  phone: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true 
  },
  email: { 
    type: String, 
    unique: true, 
    sparse: true, 
    maxlength: 40, 
    trim: true 
  },
  userName: { 
    type: String, 
    required: true, 
    unique: true, 
    maxlength: 30, 
    trim: true 
  },
  passwordHash: { 
    type: String, 
    required: true 
  },
}, { timestamps: true });

userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.__v;
  return obj;
};

const User = mongoose.model('User', userSchema);
export default User;

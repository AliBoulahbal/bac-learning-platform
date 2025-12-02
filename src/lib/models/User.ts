import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  userId: {
    type: String,
    default: null,
  },
  firstName: {
    type: String,
    default: '',
  },
  lastName: {
    type: String,
    default: '',
  },
  phone: {
    type: String,
    default: null,
  },
  otp: {
    type: String,
    default: null,
  },
  branch: {
    type: String,
    required: true,
    enum: ['Science', 'Literature', 'Economics', 'Technology', 'General'],
    default: 'General',
  },
  userType: {
    type: Number,
    default: 1,
    enum: [1, 2, 3],
  },
  email: {
    type: String,
    lowercase: true,
    sparse: true,
  },
  password: {
    type: String,
    select: false,
  },
  image: {
    type: String,
    default: '',
  },
  soldToken: {
    type: String,
    unique: true,
    sparse: true,
  },
  isTokenConsumed: {
    type: Boolean,
    default: false,
  },
  contractEndDate: {
    type: Date,
  },
  isContractActive: {
    type: Boolean,
    default: true,
  },
  progress: {
    completedLessons: [{
      lessonId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson',
      },
      completedAt: Date,
    }],
    totalTimeSpent: {
      type: Number,
      default: 0,
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

UserSchema.virtual('id').get(function() {
  return this._id.toString();
});

UserSchema.set('toJSON', { virtuals: true });
UserSchema.set('toObject', { virtuals: true });

UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  if (this.password) {
    try {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    } catch (error: any) {
      return next(error);
    }
  }
  next();
});

UserSchema.methods.comparePassword = async function(candidatePassword: string) {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.models.User || mongoose.model('User', UserSchema);
import mongoose from 'mongoose';

const TokenSchema = new mongoose.Schema({
  soldToken: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  deviceId: {
    type: String,
    default: null,
  },
  isConsumed: {
    type: Boolean,
    default: false,
  },
  consumedAt: {
    type: Date,
  },
  contractId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contract',
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

TokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.Token || mongoose.model('Token', TokenSchema);
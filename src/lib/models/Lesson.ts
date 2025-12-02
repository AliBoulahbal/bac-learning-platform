import mongoose from 'mongoose';

const LessonSchema = new mongoose.Schema({
  unitId: {
    type: String,
    required: true,
  },
  subjectId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  branch: {
    type: String,
    required: true,
    enum: ['Science', 'Literature', 'Economics', 'Technology'],
  },
  subject: {
    type: String,
    required: true,
  },
  unit: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  thumbnail: {
    type: String,
    default: '',
  },
  duration: {
    type: Number,
    default: 0,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Lesson || mongoose.model('Lesson', LessonSchema);
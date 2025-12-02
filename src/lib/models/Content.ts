import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true,
  },
  options: [{
    text: String,
    isCorrect: Boolean,
  }],
  explanation: {
    type: String,
    default: '',
  },
});

const ContentSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  type: {
    type: String,
    enum: ['video', 'text', 'quiz'],
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  data: {
    url: String,
    duration: Number,
    body: String,
    questions: [QuestionSchema],
  },
  branch: {
    type: String,
    required: true,
  },
  isFree: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Content || mongoose.model('Content', ContentSchema);
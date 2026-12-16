import mongoose from 'mongoose';

const learningHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    algorithmId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Algorithm',
      required: true,
    },
    stepsViewed: {
      type: Number,
      default: 0,
      min: 0,
    },
    timeSpent: {
      type: Number,
      default: 0,
      min: 0,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const LearningHistory = mongoose.model('LearningHistory', learningHistorySchema);
export default LearningHistory;

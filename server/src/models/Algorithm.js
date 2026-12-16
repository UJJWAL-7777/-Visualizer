import mongoose from 'mongoose';

const algorithmSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Arrays and Searching',
        'Sorting',
        'Linked Lists',
        'Stack and Queue',
        'Trees',
        'Graphs',
        'Dynamic Programming',
        'Recursion and Backtracking',
        'Greedy Algorithms',
        'Strings',
        'Hashing and Bit Manipulation',
        'Advanced Topics',
      ],
      index: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      index: true,
    },
    dataStructure: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    explanation: {
      type: String,
      required: true,
    },
    complexity: {
      timeBest: { type: String, required: true },
      timeAverage: { type: String, required: true },
      timeWorst: { type: String, required: true },
      space: { type: String, required: true },
    },
    supportedLanguages: {
      type: [String],
      default: ['cpp', 'java', 'python', 'javascript'],
    },
    prerequisites: {
      type: [String],
      default: [],
    },
    learningPaths: {
      type: [String],
      default: [],
    },
    isImplemented: {
      type: Boolean,
      default: false,
    },
    popularity: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

algorithmSchema.index({ title: 'text', description: 'text', category: 'text' });

const Algorithm = mongoose.model('Algorithm', algorithmSchema);
export default Algorithm;

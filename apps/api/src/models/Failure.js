import mongoose from 'mongoose';

const failureSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    story: {
      type: String,
      required: true,
    },
    author: {
      isAnonymous: {
        type: Boolean,
        default: true,
      },
      name: {
        type: String,
        default: null,
        trim: true,
      },
    },
    category: {
      type: String,
      default: 'other',
      index: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    year: {
      type: Number,
      default: null,
    },
    age: {
      type: Number,
      default: null,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'archived'],
      default: 'pending',
      index: true,
    },
    position: {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
      rotation: { type: Number, default: 0 },
      scale: { type: Number, default: 1 },
      layer: { type: Number, default: 0 },
    },
    reactions: {
      same: { type: Number, default: 0 },
      unexpected: { type: Number, default: 0 },
      thankYou: { type: Number, default: 0 },
    },
    likes: {
      type: Number,
      default: 0,
      min: 0,
    },
    unresolvedStatus: {
      type: String,
      enum: ['unresolved', 'over', 'unknown', null],
      default: null,
    },
    approvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Spatial index for viewport queries
failureSchema.index({ 'position.x': 1, 'position.y': 1 });
failureSchema.index({ status: 1, 'position.x': 1, 'position.y': 1 });

// Text index for search
failureSchema.index({ title: 'text', story: 'text', code: 'text' });

export default mongoose.model('Failure', failureSchema);

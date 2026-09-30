import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    failureCode: {
      type: String,
      required: true,
      index: true,
    },
    reason: {
      type: String,
      required: true,
      enum: ['spam', 'harassment', 'personal_info', 'illegal_content', 'hate_speech', 'sexual_content', 'other'],
    },
    details: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: ['open', 'reviewed', 'dismissed'],
      default: 'open',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Report', reportSchema);

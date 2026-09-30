import mongoose from 'mongoose';

const echoSchema = new mongoose.Schema(
  {
    failureCode: {
      type: String,
      required: true,
      index: true,
    },
    text: {
      type: String,
      required: true,
      maxlength: 200,
    },
    position: {
      x: Number,
      y: Number,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Echo', echoSchema);

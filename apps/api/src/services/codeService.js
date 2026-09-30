import mongoose from 'mongoose';
import { FAILURE_CODE_PREFIX, FAILURE_CODE_PADDING } from '@failure-ir/shared';

const Counter = mongoose.model(
  'Counter',
  new mongoose.Schema({
    _id: { type: String },
    seq: { type: Number, default: 0 },
  })
);

/**
 * Generate the next unique failure code.
 * Uses a counter collection for reliable sequential codes.
 */
export async function generateCode() {
  const counter = await Counter.findByIdAndUpdate(
    { _id: 'failure_code' },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  const padded = String(counter.seq).padStart(FAILURE_CODE_PADDING, '0');
  return `${FAILURE_CODE_PREFIX}-${padded}`;
}

import mongoose from 'mongoose';

const signalSchema = new mongoose.Schema({
  component_id: String,
  error: String,
  severity: String,
  timestamp: String,
  work_item_id: Number
});

const Signal = mongoose.model('Signal', signalSchema);

export default Signal;   
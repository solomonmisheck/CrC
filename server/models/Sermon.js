import mongoose from 'mongoose';

/**
 * Sermon — the media library: messages with audio/video/notes.
 */
const sermonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    speaker: { type: String, required: true },
    series: { type: String },
    scripture: { type: String }, // e.g. "John 3:16-21"
    description: { type: String },
    date: { type: Date, required: true, default: Date.now },
    audioUrl: { type: String },
    videoUrl: { type: String },
    notesUrl: { type: String },
    thumbnailUrl: { type: String },
    tags: [{ type: String }],
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Sermon = mongoose.model('Sermon', sermonSchema);
export default Sermon;

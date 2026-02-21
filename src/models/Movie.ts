import mongoose, { Schema, model, models } from 'mongoose';

const MovieSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  poster: { type: String, required: true },
  screenshots: { type: [String], default: [] },
  description: { type: String, default: '' },
  releaseDate: { type: String, default: '' },
  genre: { type: String, default: '' },
  quality: { type: String, default: '' },
  runtime: { type: String, default: '' },
  fileSize: { type: String, default: '' },
  videoUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

export const Movie = models.Movie || model('Movie', MovieSchema);

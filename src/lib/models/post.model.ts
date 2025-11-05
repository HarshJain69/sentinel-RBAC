
import mongoose, { Schema, Document, models, model, Types } from 'mongoose';
import { IUser } from './user.model';

export interface IPost extends Document {
  _id: string;
  title: string;
  body: string;
  author: IUser;
  status: 'draft' | 'published';
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema: Schema = new Schema({
  title: { type: String, required: true, trim: true },
  body: { type: String, required: true },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
}, { timestamps: true });

PostSchema.index({ author: 1, status: 1, createdAt: -1 });

export const Post = models.Post || model<IPost>('Post', PostSchema);

import { Schema, model, Document } from "mongoose";

export interface IAboutMe extends Document {
  firstName: string;
  lastName: string;
  age: number;
  occupation: string;
  workTitle: string;
  skills: string[];
  createdAt: Date;
  updatedAt: Date;
}

const aboutMeSchema = new Schema<IAboutMe>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  age: { type: Number, required: true },
  occupation: { type: String, required: true },
  workTitle: { type: String, required: true },
  skills: [{ type: String, required: true }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default model<IAboutMe>("aboutme", aboutMeSchema);

import { Schema, model, Document } from "mongoose";

export interface IPosition extends Document {
  product: string;
  name: string;
  qty: number;
  avg: number;
  price: number;
  net: string;
  day: string;
  isLoss: boolean;
}

const PositionSchema = new Schema<IPosition>({
  product: { type: String, required: true },
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  avg: { type: Number, required: true },
  price: { type: Number, required: true },
  net: { type: String, required: true },
  day: { type: String, required: true },
  isLoss: { type: Boolean, default: false },
});

export const PositionModel = model<IPosition>("position", PositionSchema);

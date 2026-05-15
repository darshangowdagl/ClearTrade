import { Schema, model, Document } from "mongoose";

export interface IHolding extends Document {
  name: string;
  qty: number;
  avg: number;
  price: number;
  net: string;
  day: string;
}

const HoldingSchema = new Schema<IHolding>({
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  avg: { type: Number, required: true },
  price: { type: Number, required: true },
  net: { type: String, required: true },
  day: { type: String, required: true },
});

export const HoldingModel = model<IHolding>("holding", HoldingSchema);

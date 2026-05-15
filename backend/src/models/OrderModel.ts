import { Schema, model, Document } from "mongoose";

export interface IOrder extends Document {
  name: string;
  qty: number;
  price: number;
  mode: "BUY" | "SELL";
}

const OrderSchema = new Schema<IOrder>({
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  price: { type: Number, required: true },
  mode: { type: String, required: true },
});

export const OrderModel = model<IOrder>("order", OrderSchema);

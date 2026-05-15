import "dotenv/config";
import express, { Request, Response } from "express";
import mongoose from "mongoose";
import cors from "cors";

import { HoldingModel } from "./models/HoldingModel";
import { PositionModel } from "./models/PositionModel";
import { OrderModel } from "./models/OrderModel";

const app = express();
const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL as string;
 
// Middleware
app.use(cors());
app.use(express.json());

// GET: All Holdings
app.get("/allHoldings", async (req: Request, res: Response) => {
  try {
    const allHoldings = await HoldingModel.find({});
    res.status(200).json(allHoldings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching holdings", error });
  }
});

// GET: All Positions
app.get("/allPositions", async (req: Request, res: Response) => {
  try {
    const allPositions = await PositionModel.find({});
    res.status(200).json(allPositions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching positions", error });
  }
});

// POST: Create New Order
app.post("/newOrder", async (req: Request, res: Response) => {
  try {
    const { name, qty, price, mode } = req.body;
    const newOrder = new OrderModel({ name, qty, price, mode });
    await newOrder.save();
    res.status(201).send("Order saved successfully!");
  } catch (error) {
    res.status(400).json({ message: "Error saving order", error });
  }
});

// Database & Server Start
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

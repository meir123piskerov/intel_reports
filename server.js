import express from "express";
import "dotenv/config";
import { connectMongo } from "./data/connection.js";
import reports from "./routes/reports.js";

const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;
const port = process.env.port;
export const mongoDB = await connectMongo(uri, dbName);
const app = express();
app.use(express.json());

app.use("/reports", reports);
app.listen(port, () => {
  console.log("Server running on http://localhost:8001");
});

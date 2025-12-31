import express from "express";
import { mongoDB } from "../server.js";
import { ObjectId } from "mongodb";
const reports = express();

reports.post("/", async (req, res) => {
  const report = req.body;
  const reportKeys = Object.keys(report);
  const reportValues = Object.values(report);
  const agentReport = {
    fieldCode: req.body.fieldCode,
    location: req.body.location,
    threatLevel: req.body.threatLevel,
    timestamp: new Date().toISOString,
    description: req.body.description,
    confirmed: req.body.confirmed,
  };
  if (report && reportKeys.length === 5) {
    if (reportValues.length === 5) {
      if (
        typeof agentReport.fieldCode === "string" &&
        typeof agentReport.location === "string" &&
        typeof agentReport.threatLevel === "number" &&
        typeof agentReport.description === "string" &&
        typeof agentReport.confirmed === "boolean"
      ) {
        const result = await mongoDB
          .collection("intel_reports")
          .insertOne(agentReport);
        res.json({ id: result.insertedId });
      }
      res.status(400).send("invalid value");
    }

    res.status(400).send("value missing");
  }
  res.status(400).send("invalid request");
});

reports.get("/", async (req, res) => {
  try {
    const report = await mongoDB.collection("intel_reports").find().toArray();
    res.status(200).json({ reports: report });
  } catch (error) {
    res.status(404).send(error);
  }
});

reports.get("/high", async (req, res) => {
  try {
    const report = await mongoDB
      .collection("intel_reports")
      .find({ threatLevel: { $gte: 4 } })
      .toArray();
    res.status(200).json({ reports: report });
  } catch (error) {
    res.status(404).send(error);
  }
});

reports.put("/:id/confirm", async (req, res) => {
  try {
    await mongoDB
      .collection("intel_reports")
      .updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: { confirmed: false } }
      );
    const report = await mongoDB
      .collection("intel_reports")
      .findOne({ _id: new ObjectId(req.params.id) });
    res.status(200).send(report);
  } catch (error) {
    res.status(404).send(error);
  }
});

reports.delete("/:id", async (req, res) => {
  try {
    const deleteReport = await mongoDB
      .collection("intel_reports")
      .deleteOne({ _id: new ObjectId(req.params.id) });
    if (deleteReport.deletedCount) {
      res.status(200).send("id deleted");
    } else {
      res.status(404).send("id not found");
    }
  } catch (error) {
    res.status(404).send(error);
  }
});
export default reports;

import { MongoClient } from "mongodb";

let db;

export async function connectMongo(uri, dbName) {
  console.log(uri);

  if (db) return db;
  const client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);
  console.log("mongoDB", db.databaseName);

  return db;
}

import express from "express";
import cors from "cors";
import queryRoutes from "./routes/query.routes";
import updateRoutes from "./routes/update.routes";
import arrayRoutes from "./routes/array.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Mongo Advanced Queries API" });
});

app.use("/api/products/query", queryRoutes);
app.use("/api/products/update", updateRoutes);
app.use("/api/products/array", arrayRoutes);

export default app;

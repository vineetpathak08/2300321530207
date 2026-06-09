import express from "express";
import optimizationRoutes from "./routes/optimization.routes";

const app = express();

app.use(express.json());

app.use("/optimize", optimizationRoutes);


app.listen(3000, () => {
  console.log(`Server running on port 3000`);
});
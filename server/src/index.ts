import express from "express";
import dotenv from "dotenv";
import { dbConn } from "./config/db.js";
import inventoryRouter from "./routes/inventoryRoute.js";
import categoryRouter from "./routes/categoryRoutes.js";
import reportRouter from "./routes/reportRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());
dbConn();

app.use("/api/hotel", inventoryRouter);
app.use("/api/category", categoryRouter);
app.use("/api/reports", reportRouter);

app.listen(port, () => {
  console.log(`Your Port is running on ${port}`);
});

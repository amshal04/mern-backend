import chalk from "chalk";
import 'dotenv/config';
import express from "express";
import cors from "cors";
import connectDb from "./database/db.js";
import userRoute from "./routes/router.js"

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());

// call router
app.use("/api", userRoute)

// call database function
connectDb();

app.get("/", (req, res) => {
  res.json({ message: "Server is running 🚀" });
});

app.listen(PORT, () => {
  console.log(
    chalk.bgCyan.bold(`🚀 Server running at http://localhost:${PORT}`)
  );
});

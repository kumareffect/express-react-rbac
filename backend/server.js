import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import router from "./routes/auth.routes.js";

dotenv.config();

const app = express();

const api = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use("/api", router);

app.listen(api, () => {
  console.log("Server started on port 2000");
});

import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import router from "./routes/auth.routes.js";
import { adminBootstrap } from "./services/super.service.js";

dotenv.config();

const app = express();

const api = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use("/api", router);

(async () => {
  adminBootstrap();
})();

app.listen(api, () => {
  console.log("Server started on port 2000");
});

import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import login from "./routes/auth.routes.js";
import superAdminRegister from "./routes/superAdmin.route.js";
import { adminLogin } from "./controllers/auth.controller.js";

dotenv.config();

const app = express();

const api = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use("/api", superAdminRegister);
app.use("/api", login);
app.use("/api", adminLogin);

app.listen(api, () => {
  console.log("Server started on port 2000");
});

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import UserRoutes from "./routes/user.route.js"
import errorMiddleware from "./middleware/error.middleware.js";
import cookieParser from "cookie-parser";

dotenv.config();


const app = express();

app.use(express.json());
app.use(cookieParser());


// CORS for frontend
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


//Server routes
app.use("/api/v1/user",UserRoutes);

// error handler 
app.use(errorMiddleware);

export default app;
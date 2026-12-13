import express from "express";
import notesRoutes from "./Routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;




//middleware
app.use(cors({
    origin : "http://localhost:5173"
}));
app.use(express.json());
app.use(rateLimiter);


app.use("/api/notes",  notesRoutes);


//only after connecting to the database then listen on this port
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Express server 20 started", PORT);
    });

})






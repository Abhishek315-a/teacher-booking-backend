import express from "express"
import cors from "cors"
import userRoutes from "./routes/user.routes"
import errorHandler from "./middleware/errorHandler"
import teacherRoutes from "./routes/teacher.routes"
import sessionRoutes from "./routes/session.routes"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/users",userRoutes);
app.use("/teachers", teacherRoutes);
app.use("/sessions", sessionRoutes);

app.get("/",(req,res)=>{
    res.send("Teacher Booking Api running....");
})
app.use(errorHandler);

export default app
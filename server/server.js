const express = require("express");
const cors = require("cors");
require("dotenv").config();

const auditRoutes = require("./routes/auditRoutes");


const app = express();


app.use(cors());

app.use(express.json());


// API Routes
app.use("/api", auditRoutes);


// Health Check Route
app.get("/", (req,res)=>{

    res.status(200).json({
        message:"PagePulse Backend Running",
        status:"OK"
    });

});


// Global Error Handler
app.use((err,req,res,next)=>{

    console.error(err.message);

    res.status(500).json({
        success:false,
        error:"Internal Server Error"
    });

});


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(
        `🚀 Server running on port ${PORT}`
    );

});
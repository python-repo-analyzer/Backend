const express = require("express");
const cors = require("cors");

const analyzeRoute = require("./routes/analyze.route");

const app = express();


app.use(express.json());     
app.use(express.urlencoded({ extended: true })); 


app.use(cors());
app.use(express.json());

app.use("/api/analyze", analyzeRoute);

app.listen(8080, () => console.log("Server running on port 8080"));

const express = require("express");
import { clerkMiddleware } from '@clerk/express'
const cors = require('cors')
const User = require('./models/User.model.js');
const dotenv = require('dotenv');
const { connectDb } = require("./lib/_db.js");
const { default: Message } = require("./models/Message.model.js");
dotenv.config()

const app = express();
const PORT = process.env.PORT;

app.use(express.json())
app.use(cors({origin: process.env.FRONTEND_URL, credentials: true}))
app.use(clerkMiddleware());

app.get("/", (req, res) => {
    console.log(req);
    // res.send("hello! how are you...")
    res.status(200).json({ok: true})
})


app.listen(PORT, () => {
  connectDb()
  console.log(`server is running on http://localhost:${PORT}`);
});

const express = require('express')
const app = express()
const bodyParser = require('body-parser')
const cors = require('cors')
const path = require('path')
const PORT = 3000;
const db = require('./db.js')

const router = require('./routes/index.js')
const mongoose = require('mongoose');
const Question = require('./models/Question');


//database
db.connect();

//middle ware
app.use(bodyParser.json({ limit: "50mb" }))
app.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }))

//cors
app.use((req, res, next) => {
  // req.headers("Access-Control-Allow-Origin", "*")
  // req.headers("Access=Control-Allow-Headers", "*");

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next()
})

//routes
app.use('/api', router);

app.use('/uploads', express.static(path.join(__dirname, "/../uploads")))
app.use('/uploads', express.static(path.join(__dirname, "/../frontend/build")));

app.get("*", (req, res) => {
  try {
    res.sendFile(path.join('${__dirname}/../frontend/build/index.html'))
  } catch (e) {
res.send("Oops! unexpected error")
  }
})

app.use(cors())

//server listening

app.listen(process.env.PORT || PORT,() => {
  console.log(`server is running on port ${PORT}`)
})
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    console.log(req);
    res.send("hello! how are you...")
})

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`server is runnit on http://localhost:${PORT}`);
});

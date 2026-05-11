const express = require('express');

const app = express();

app.use("/greet", (req, res) => {
    res.send("Greeting luck for this page");
})

app.use("/test", (req, res) => {
    res.send("Testing Page");
})

app.use("/", (req, res) => {
    res.send("Home Page");
});

app.listen(3000, () => {
    console.log("Server is running successfully.");
});
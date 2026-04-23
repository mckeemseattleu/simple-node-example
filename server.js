const express = require("express");
const app = express();
const PORT = 3000;

// Serve files from the public folder
app.use(express.static("public"));

// Simple API endpoint
app.get("/hello", (req, res) => {
  res.json({ message: "Hello from the Node.js server!" });
});

app.listen(PORT, () => {
  console.log(`Server1 running at http://localhost:${PORT}`);
});
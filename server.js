const express = require("express");
const app = express();

app.use(express.json());

// Example route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Render server!" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from the server!" });
});

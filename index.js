const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post("/license/check-license", (req, res) => {
  const key = req.body.license_key;

  if (key === "TEST-1234") {
    res.json({ remainingDays: 365 });
  } else {
    res.status(403).json({ message: "Invalid license" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

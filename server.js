const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

// Allow frontend access
app.use(cors());

// Health check
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Swiggy proxy API
app.get("/api/restaurants", async (req, res) => {
  try {
    const swiggyUrl =
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.3095478&lng=78.5171083&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

    const response = await axios.get(swiggyUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "application/json",
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error("Swiggy API Error:", error.message);
    res.status(500).json({ error: "Failed to fetch Swiggy data" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

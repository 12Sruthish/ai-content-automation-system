const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { generateContent } = require("./agents/generator");
const { checkCompliance } = require("./agents/compliance");
const { formatContent } = require("./agents/formatter");
const { optimizeContent } = require("./agents/optimizer");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  const { topic } = req.body;

  try {
    // Step 1: Generate content
    const generated = await generateContent(topic);

    // Step 2: Compliance check
    const checked = await checkCompliance(generated);

    // Step 3: Format content
    const formatted = await formatContent(checked);

    // Step 4: Optimize content
    const optimized = await optimizeContent(formatted);

    res.json({ result: optimized });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
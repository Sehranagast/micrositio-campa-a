import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: "200kb" }));

// endpoint que recibe eventos del micrositio
app.post("/events", (req, res) => {
  const evt = req.body;
  console.log("[event]", new Date().toISOString(), evt);
  res.status(204).end();
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, () =>
  console.log("Analytics backend listening on http://localhost:" + PORT)
);

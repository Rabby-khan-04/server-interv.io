import express from "express";
// import path from "path";
import { ENV } from "./lib/env.js";
import connectDB from "./lib/db.js";

const app = express();
const port = ENV.PORT || 3000;
// const __dirname = path.resolve();

app.get("/health", (req, res) => {
  res.status(200).json({ msg: "API is up and running" });
});

// // For deploy project into Sevalla
// if (ENV.NODE_ENV === "production") {
//   app.use(express.static(path.join(__dirname, "../client-interv.io/dist")));
//   app.get("/{*any}", (req, res) => {
//     res.sendFile(
//       path.join(__dirname, "../client-interv.io", "dist", "index.html")
//     );
//   });
// }

const startServer = async () => {
  try {
    const instance = await connectDB();
    if (instance?.connection?.host) {
      app.on("error", (err) => {
        console.log(`❌ ERROR: `, err);
        throw err;
      });
      console.log(`📦 Using database: ${instance.connection.name}`);
      app.listen(port, () => {
        console.log(`🚀 SERVER is successfully listening on PORT: ${port}`);
      });
    }
  } catch (err) {
    console.log(`❌ MONGODB CONNECTION FAILED!! ERROR: `, err);
  }
};

startServer();

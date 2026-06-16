const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
const { uploadRouter } = require("./routes/uploadRoutes");
app.use("/api", uploadRouter);

const port = 3000;
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});

/*
  Loaded first so that every module evaluated below
  (routes -> controllers -> utils) already sees process.env.
*/
import "dotenv/config";

import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

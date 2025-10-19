const express = require("express");
const app = express();

const APP_MESSAGE = process.env.APP_MESSAGE || "Hello 👋";
const LOG_LEVEL = process.env.LOG_LEVEL || "info";
const DB_USER = process.env.DB_USER ? "<set>" : "<missing>";
const DB_PASSWORD = process.env.DB_PASSWORD ? "<set>" : "<missing>";

app.get("/", (_, res) => {
  res.json({
    status: "ok",
    message: APP_MESSAGE,
    logLevel: LOG_LEVEL,
    dbUser: DB_USER,
    dbPassword: DB_PASSWORD,
    timestamp: new Date().toISOString()
  });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Listening on ${port}`));

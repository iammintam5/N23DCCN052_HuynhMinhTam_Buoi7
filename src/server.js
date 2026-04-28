const app = require("./app");
const env = require("./config/env");
const { connectDatabase } = require("./config/database");

function getStartupHelp(error, mongoUri) {
  if (error.message.includes("querySrv")) {
    return [
      "MongoDB SRV lookup failed.",
      "The current MONGODB_URI is using mongodb+srv:// and your network or DNS cannot resolve the Atlas SRV record.",
      "Options:",
      "1. Replace MONGODB_URI with a standard mongodb:// Atlas connection string from MongoDB Atlas.",
      "2. Or switch to local MongoDB: mongodb://127.0.0.1:27017/student_management_api",
    ].join("\n");
  }

  if (error.message.includes("ECONNREFUSED") && mongoUri.includes("127.0.0.1")) {
    return [
      "Local MongoDB is not accepting connections.",
      "Start the MongoDB service, then run the server again.",
    ].join("\n");
  }

  if (error.message.toLowerCase().includes("authentication failed")) {
    return "MongoDB authentication failed. Recheck username, password, and database user permissions.";
  }

  return null;
}

async function startServer() {
  try {
    await connectDatabase(env.mongoUri);

    app.listen(env.port, () => {
      console.log(`Server is running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    const startupHelp = getStartupHelp(error, env.mongoUri);

    if (startupHelp) {
      console.error(startupHelp);
    }

    process.exit(1);
  }
}

startServer();

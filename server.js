import app from "./app.js";
import connectTodb from "./config/config.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectTodb();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("DB connection failed", error);
    process.exit(1);
  }
};

startServer()
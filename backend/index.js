import app from "./server.js";
import mongodb from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const MongoClient = mongodb.MongoClient;
const port = process.env.PORT || 8000;

const uri = `mongodb+srv://${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@cluster0.wjosahd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

MongoClient.connect(uri, {
  maxPoolSize: 50,
  wtimeoutMS: 2500,
  useNewUrlParser: true,
})
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.stack);
    process.exit(1);
  })
  .then(async client => {
    console.log("✅ Connected to MongoDB Atlas");
    // Later you will do: await ReviewsDAO.injectDB(client)
    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
    });
  });

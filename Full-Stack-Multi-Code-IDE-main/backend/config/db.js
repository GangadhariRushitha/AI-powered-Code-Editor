// const mongoose = require("mongoose");

// const connectDB = async () => {
//   try {

//     await mongoose.connect("mongodb+srv://gangadharirushitha:Rushitha@cluster0.jjhdr.mongodb.net/?retryWrites=true&w=majority",{
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log("MongoDB connected");
    
//   } catch (error) {
//     console.log(error)
//   }
// };

// module.exports = connectDB;


const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1); // Exit process if DB fails to connect
  }
};

module.exports = connectDB;

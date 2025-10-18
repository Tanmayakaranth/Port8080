//server.js
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");
// require("dotenv").config();

// const app = express();
// app.use(cors({ origin: "*" })); // Allow all origins
// app.use(express.json());

// // Check if MongoDB URI is set
// console.log("MongoDB URI:", process.env.MONGO_URI);

// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// const userSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
// });

// const User = mongoose.model("User", userSchema);


// // **Signup Route**
// app.post("/signup", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     console.log("Received Signup Request:", email);

//     if (!email || !password)
//       return res.status(400).json({ message: "All fields are required" });

//     const existingUser = await User.findOne({ email });
//     if (existingUser)
//       return res.status(400).json({ message: "User already exists" });

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const newUser = new User({ email, password: hashedPassword });
//     await newUser.save();

//     // Generate JWT
//     const token = jwt.sign({ email: newUser.email }, process.env.JWT_SECRET, {
//       expiresIn: "1h",
//     });

//     res.status(201).json({ message: "User registered successfully", token });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// // **Login Route**
// app.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid password" });

//     const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
//       expiresIn: "1h",
//     });

//     res.status(200).json({ message: "Login successful", token });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// // *Update Route*
// app.post("/update", async (req, res) => {
//   try {
//     const { gotOnBus, delayTime, delayReason, crowdLevel, comment, userId } = req.body;

//     if (!userId) return res.status(400).json({ message: "User ID is required" });

//     const user = await User.findById(userId);
//     if (!user) return res.status(400).json({ message: "User not found" });

//     const newUpdate = new Update({
//       gotOnBus,
//       delayTime,
//       delayReason,
//       crowdLevel,
//       comment,
//       user: user._id,
//     });
//     await newUpdate.save();

//     res.status(201).json({ message: "Update submitted successfully", update: newUpdate });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
app.use(cors({ origin: "*" })); // Allow all origins
app.use(express.json());

// Check if MongoDB URI is set
console.log("MongoDB URI:", process.env.MONGO_URI);

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const User = mongoose.model("User ", userSchema);

//Feedback Schema
const feedbackSchema = new mongoose.Schema({
  feedback: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User " },
}, { timestamps: true });
// const updateSchema = new mongoose.Schema({
//     gotOnBus: { type: Boolean, required: true },
//     delayTime: { type: Number, required: true }, // Assuming delayTime is in minutes
//     delayReason: { type: String, required: true },
//     crowdLevel: { type: String, required: true },
//     comment: { type: String, required: false },
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User  " },
//   }, { timestamps: true });

const Feedback = mongoose.model("Feedback", feedbackSchema);

// **Signup Route**
app.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Received Signup Request:", email);

    if (!email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const existingUser  = await User.findOne({ email });
    if (existingUser )
      return res.status(400).json({ message: "User  already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser  = new User({ email, password: hashedPassword });
    await newUser .save();

    // Generate JWT
    const token = jwt.sign({ email: newUser .email, id: newUser ._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(201).json({ message: "User  registered successfully", token });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// **Login Route**
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User  not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ email: user.email, id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

const updateSchema = new mongoose.Schema({
  gotOnBus: { type: Boolean, required: true },
  delayTime: { type: Number, required: true }, // Assuming delayTime is in minutes
  delayReason: { type: String, required: true },
  crowdLevel: { type: String, required: true },
  comment: { type: String, required: false },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User " },
}, { timestamps: true });

const Update = mongoose.model("Update", updateSchema);

// **Update Route**
// **Update Route**
// app.post("/update", async (req, res) => {
//   try {
//     const { gotOnBus, delayTime, delayReason, crowdLevel, comment } = req.body;
//     const token = req.headers.authorization?.split(" ")[1];

//     if (!token) return res.status(401).json({ message: "Unauthorized" });

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const userId = decoded.id;

//     const newUpdate = new Update({
//       gotOnBus,
//       delayTime,
//       delayReason,
//       crowdLevel,
//       comment,
//       user: userId,
//     });

//     await newUpdate.save();
//     res.status(201).json({ message: "Update submitted successfully", update: newUpdate });
//   } catch (err) {
//     console.error("Error saving update:", err); // Log the error for debugging
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });
// **Update Route**
app.post("/update", async (req, res) => {
  try {
    const { gotOnBus, delayTime, delayReason, crowdLevel, comment } = req.body;
    const token = req.headers.authorization?.split(" ")[1];

    // Check if the token is provided
    if (!token) return res.status(401).json({ message: "Unauthorized" });
 r
    // Verify the token and extract user ID
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    // Create a new update instance
    const newUpdate = new Update({
      gotOnBus,
      delayTime,
      delayReason,
      crowdLevel,
      comment,
      user: userId, // Associate the update with the user
    });

    // Save the update to the database
    await newUpdate.save();

    // Respond with success message
    res.status(201).json({ message: "Update submitted successfully", update: newUpdate });
  } catch (err) {
    console.error("Error saving update:", err); // Log the error for debugging
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


// **Feedback Route**
app.post("/feedback", async (req, res) => {
  try {
    const { feedback } = req.body;
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const newFeedback = new Feedback({
      feedback,
      user: userId,
    });

    await newFeedback.save();
    res.status(201).json({ message: "Feedback submitted successfully", feedback: newFeedback });
  } catch (err) {
    console.error("Error saving feedback:", err); // Log the error for debugging
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
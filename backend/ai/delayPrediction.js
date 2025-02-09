const tf = require("@tensorflow/tfjs");
const moment = require("moment");

// Dummy training data (historical delays in minutes)
const trainingData = [
  { weather: 1, traffic: 3, delay: 5 },
  { weather: 2, traffic: 5, delay: 10 },
  { weather: 3, traffic: 7, delay: 15 },
];

// Convert data to TensorFlow tensors
const trainXs = tf.tensor2d(trainingData.map(d => [d.weather, d.traffic]));
const trainYs = tf.tensor2d(trainingData.map(d => [d.delay]));

// Build a simple linear model
const model = tf.sequential();
model.add(tf.layers.dense({ units: 1, inputShape: [2] }));
model.compile({ optimizer: "sgd", loss: "meanSquaredError" });

// Train the model
async function trainModel() {
  await model.fit(trainXs, trainYs, { epochs: 100 });
  console.log("AI Model Trained ✅");
}

trainModel();

// Predict delay based on weather & traffic data
async function predictDelay(weather, traffic) {
  const input = tf.tensor2d([[weather, traffic]]);
  const prediction = model.predict(input);
  const delay = prediction.dataSync()[0];
  return Math.round(delay); // Convert to nearest minute
}

module.exports = { predictDelay };

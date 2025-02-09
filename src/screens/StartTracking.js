import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function StartTracking({ navigation }) {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [busNumber, setBusNumber] = useState("");
  const [trackingData, setTrackingData] = useState(null);

  // Dummy API Data (Hardcoded for Buses)
  const dummyBusData = [
    { number: "123", location: "Near MG Road", status: "On Time" },
    { number: "456", location: "Delayed at Silk Board", status: "Delayed" },
    { number: "789", location: "Arriving at Majestic", status: "On Time" },
  ];

  const searchBus = () => {
    if (!fromLocation || !toLocation || !busNumber) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    // Search in dummy bus data
    const result = dummyBusData.find((bus) => bus.number === busNumber);

    if (result) {
      setTrackingData(result);
    } else {
      setTrackingData(null);
      Alert.alert("Not Found", "No matching bus found.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Start Bus Tracking</Text>

      <Text style={styles.label}>From</Text>
      <TextInput
        placeholder="Enter starting location"
        value={fromLocation}
        onChangeText={setFromLocation}
        style={styles.input}
      />

      <Text style={styles.label}>To</Text>
      <TextInput
        placeholder="Enter destination"
        value={toLocation}
        onChangeText={setToLocation}
        style={styles.input}
      />

      <Text style={styles.label}>Bus Number</Text>
      <TextInput
        placeholder="Enter bus number"
        value={busNumber}
        onChangeText={setBusNumber}
        style={styles.input}
      />

      <Button title="Search Bus" onPress={searchBus} />

      {trackingData && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            Location: {trackingData.location}
          </Text>
          <Text style={styles.resultText}>Status: {trackingData.status}</Text>
        </View>
      )}
      <View style={{ height: 20 }} />
      <View style={styles.buttonContainer}>
        <Button
          title="Back to Home"
          onPress={() => navigation.navigate("Home")}
        />
      </View>
    </View>
  );
}

// 🔹 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f4f4",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
  input: {
    marginBottom: 12,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#e3e3e3",
    borderRadius: 5,
  },
  resultText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

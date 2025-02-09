import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView, Image } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen({ navigation }) {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const handleSearchBuses = async () => {
    try {
      const response = await fetch("http://172.16.129.11:5000/api/routes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ source, destination }),
      });

      // Check if the response is OK
      if (!response.ok) {
        const errorData = await response.text(); // Get the response as text
        console.error("Error response:", errorData);
        return; // Exit the function if there's an error
      }

      const data = await response.json(); // Now parse as JSON
      // Handle success (e.g., navigate to search results)
      navigation.navigate("Map", { source, destination });
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.circleContainer}>
        <LinearGradient
          colors={['#603f8b', '#a16ae8']}
          style={styles.circle}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
        />
      </View>

      <Text style={styles.title}>OnTrack - Bus Tracker</Text>

      {/* Source & Destination Inputs */}
      <TextInput
        style={styles.input}
        placeholder="Enter Source"
        value={source}
        onChangeText={setSource}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Destination"
        value={destination}
        onChangeText={setDestination}
      />

      {/* Buttons */}
      <Button
        mode="contained"
        onPress={handleSearchBuses} // Call the function here
        style={styles.button}
      >
        Track Bus
      </Button>

      <Button
        mode="outlined"
        onPress={() => navigation.navigate('Feedback')}
        style={styles.button}
      >
        Feedback
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  circleContainer: {
    position: 'absolute',
    top: 1,
    left: -30,
    right: 160,
    height: 205,
    overflow: 'hidden',
    borderBottomLeftRadius: 300,
    borderBottomRightRadius: 950,
  },
  circle: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  button: {
    marginVertical: 5,
  }
});
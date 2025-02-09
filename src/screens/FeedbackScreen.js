import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView, Image } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FeedbackPage = () => {
  const [feedback, setFeedback] = useState('');
  const API_URL = "http://172.16.128.61:5000"; // Change this if needed

  const handleFeedback = async (feedbackData) => {
    try {
      // Retrieve the token from AsyncStorage
      const token = await AsyncStorage.getItem("token");

      // Make sure the token is available
      if (!token) {
        Alert.alert("Error", "You need to be logged in to submit feedback.");
        return;
      }

      // Send feedback data to the server
      const response = await axios.post(
        `${API_URL}/feedback`,
        feedbackData,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Include the token in the request headers
          },
        }
      );

      console.log("Feedback Response:", response.data);

      if (response.status === 201) {
        Alert.alert("Success", "Thank you for your feedback!");
        setFeedback(''); // Clear the input after submission
      }
    } catch (error) {
      console.error("Feedback Error:", error.response ? error.response.data : error);
      Alert.alert("Feedback Failed", error.response?.data?.message || "Something went wrong.");
    }
  };

  const handleSubmit = () => {
    if (!feedback) {
      Alert.alert('Error', 'Please enter your feedback.');
      return;
    }

    const feedbackData = {
      feedback: feedback, // Adjust this according to your backend requirements
    };

    handleFeedback(feedbackData);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.circleContainer}>
        <LinearGradient
          colors={['#603f8b', '#a16ae8']}
          style={styles.circle}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
        />
      </View>
      
      <CenteredImage />
      <Text style={styles.title}>Feedback Page</Text>
      <TextInput
        label="Your Feedback"
        value={feedback}
        onChangeText={setFeedback}
        mode="outlined"
        multiline
        numberOfLines={4}
        style={styles.input}
      />
      <Button mode="contained" onPress={handleSubmit} style={styles.button}>
        Submit Feedback
      </Button>
    </ScrollView>
  );
};

const CenteredImage = () => {
  return (
    <View style={styles.imageContainer}>
      <Image
        source={require('../../assets/logo.png')} // Replace with your image path
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  circleContainer: {
    position: 'absolute',
    top: 1,
    left: -30,
    right: 160,
    height: 205,
    overflow: 'hidden',
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 950,
  },
  circle: {
    flex: 1,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 30, // Adjust as needed
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 20,
  },
  button: {
    marginTop: 10,
  },
  image: {
    width: 200,
    height: 200,
  },
});

export default FeedbackPage;
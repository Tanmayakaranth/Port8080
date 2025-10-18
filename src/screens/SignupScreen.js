import React, { useState } from "react";
import { View, StyleSheet, KeyboardAvoidingView, Alert, Image, ScrollView } from "react-native"; // Import ScrollView here
import { TextInput, Button, Text } from "react-native-paper";
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const API_URL = "http://172.16.128.61:5000"; // Change this if needed

  const handleSignUp = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    try {
      console.log("Sending Signup Request...");
      const response = await axios.post(`${API_URL}/signup`, { email, password });

      console.log("Signup Response:", response.data);

      if (response.status === 201) {
        await AsyncStorage.setItem("token", response.data.token);
        Alert.alert("Success", "Account created! Logging in...");
        navigation.navigate("Home");
      }
    } catch (error) {
      console.error("Signup Error:", error.response ? error.response.data : error);
      Alert.alert("Signup Failed", error.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.circleContainer}>
          <LinearGradient
            colors={['#603f8b', '#a16ae8']}
            style={styles.circle}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
          />
        </View>
        <CenteredImage />
        <Text style={styles.title}>Create an Account</Text>
        <TextInput label="Email" value={email} onChangeText={setEmail} mode="outlined" style={styles.input} />
        <TextInput label="Password" value={password} onChangeText={setPassword} mode="outlined" secureTextEntry style={styles.input} />
        <TextInput label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} mode="outlined" secureTextEntry style={styles.input} />
        <Button mode="contained" onPress={handleSignUp} style={styles.button}>Sign Up</Button>
        
        {/* New Text for Navigation to Login */}
        <Text style={styles.loginText}>
          Already a user?{' '}
          <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
            Go to Login
          </Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const CenteredImage = () => {
  return (
    <View style={styles.imageContainer}>
      <Image
         source={require('../../assets/logo.png')} // Ensure this path is correct
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  scrollContainer: { flexGrow: 1, justifyContent: "flex-start", paddingHorizontal: 20, paddingBottom: 20 },
  circleContainer: {
    position: 'absolute',
    top: 0, // Start from the top
    left: -30,
    right: 160,
    height: 205,
    overflow: 'hidden',
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 950,
  },
  circle: { flex: 1 },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 120, // Increased margin to provide space below the gradient bubble
  },
  image: {
    width: 200, // Adjust width as needed
    height: 200, // Adjust height as needed
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, alignSelf: "center" },
  input: { marginBottom: 10 },
  button: { marginTop: 10, paddingVertical: 5 },
  loginText: {
    marginTop: 15,
    textAlign: 'center',
  },
  loginLink: {
    color: 'blue',
    fontWeight: 'bold',
  },
});
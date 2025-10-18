import React, { useState } from "react";
import { View, StyleSheet, KeyboardAvoidingView, Alert, ScrollView } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'react-native';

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

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const API_URL = "http://172.16.128.61:5000"; // Change this if needed

  const handleLogin = async () => {
    try {
      const response = await axios.post(`${API_URL}/login`, { email, password });

      console.log("Login Response:", response.data);

      if (response.status === 200) {
        await AsyncStorage.setItem("token", response.data.token);
        Alert.alert("Success", "Login successful!");
        navigation.navigate("Home");
      }
    } catch (error) {
      console.error("Login Error:", error.response ? error.response.data : error);
      Alert.alert("Login Failed", error.response?.data?.message || "Something went wrong.");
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
        <Text style={styles.title}>Login</Text>
        <TextInput label="Email" value={email} onChangeText={setEmail} mode="outlined" style={styles.input} />
        <TextInput label="Password" value={password} onChangeText={setPassword} mode="outlined" secureTextEntry style={styles.input} />
        <Button mode="contained" onPress={handleLogin} style={styles.button}>Login</Button>
        <Text style={styles.signupText}>
          New user?{' '}
          <Text style={styles.signupLink} onPress={() => navigation.navigate('Signup')}>
            Sign Up
          </Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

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
  circle: {
    flex: 1,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 150, // Adjusted to provide space below the bubble
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, alignSelf: "center", fontFamily: 'sans-serif', },
  input: { marginBottom: 10 },
  button: { marginTop: 10, paddingVertical: 5 },
  signupText: {
    marginTop: 15,
    textAlign: 'center',
  },
  signupLink: {
    color: 'blue',
    fontWeight: 'bold',
  },
  image: {
    width: 200,
    height: 200,
  },
});
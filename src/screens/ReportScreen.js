import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function ReportScreen() {
  const [busNumber, setBusNumber] = useState('');
  const [location, setLocation] = useState('');
  const [issue, setIssue] = useState('');

  const submitReport = () => {
    if (!busNumber || !location || !issue) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    // Simulate API call (Replace this with actual API request)
    console.log('Report submitted:', { busNumber, location, issue });

    Alert.alert("Report Submitted", "Your report has been sent successfully.");

    // Clear input fields after submission
    setBusNumber('');
    setLocation('');
    setIssue('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Report an Issue</Text>

      <TextInput
        placeholder="Bus Number"
        value={busNumber}
        onChangeText={setBusNumber}
        style={styles.input}
      />

      <TextInput
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
        style={styles.input}
      />

      <TextInput
        placeholder="Describe the Issue"
        value={issue}
        onChangeText={setIssue}
        multiline
        numberOfLines={4}
        style={[styles.input, styles.textArea]}
      />

      <Button title="Submit Report" onPress={submitReport} />
      <br></br>
      <Button title="Back to Home" onPress={() => navigation.navigate('Home')} style={styles.clearButton}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f4f4',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    marginBottom: 12,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
});


//updatebussceen.js

import React, { useState } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, Text, KeyboardAvoidingView, ScrollView } from 'react-native';
import { Button, TextInput, IconButton, RadioButton } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';

export default function UpdateBusScreen({ navigation }) {
  const [gotOnBus, setGotOnBus] = useState(null);
  const [delayTime, setDelayTime] = useState('');
  const [delayReason, setDelayReason] = useState('');
  const [crowdLevel, setCrowdLevel] = useState('');
  const [comment, setComment] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const handleSubmit = () => {
    console.log("Submit button pressed");
    if (!gotOnBus && !delayTime && !crowdLevel) {
      console.log("No updates provided.");
      return;
    }
    console.log("Report submitted successfully.");
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={styles.container}>
      <View style={styles.circleContainer}>
        <LinearGradient
          colors={['#603f8b', '#a16ae8']}
          style={styles.circle}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
        />
      </View>

      <IconButton
        icon="chevron-left"
        size={30}
        onPress={() => {
          console.log("Back button pressed in UpdateBusScreen");
          navigation.goBack();
        }}
        style={styles.backButton}
        iconColor="#FFFFFF" // Set the icon color to white
      />
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Update Bus Status</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.subtitle}>Did you get on the bus?</Text>
        <View style={styles.buttonRow}>
          <Button mode={gotOnBus === 'yes' ? 'contained' : 'outlined'} onPress={() => setGotOnBus('yes')}>
            Yes
          </Button>
          <Button mode={gotOnBus === 'no' ? 'contained' : 'outlined'} onPress={() => setGotOnBus('no')}>
            No
          </Button>
        </View>

        <Text style={styles.subtitle}>Report Delay (Optional)</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={delayTime}
            style={styles.picker}
            onValueChange={(itemValue) => setDelayTime(itemValue)}
          >
            <Picker.Item label="Select Delay Time" value="" />
            <Picker.Item label="10 mins" value="10" />
            <Picker.Item label="20 mins" value="20" />
            <Picker.Item label="30 mins" value="30" />
          </Picker>
        </View>

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={delayReason}
            style={styles.picker}
            onValueChange={(itemValue) => setDelayReason(itemValue)}
          >
            <Picker.Item label="Select Delay Reason" value="" />
            <Picker.Item label="Traffic" value="Traffic" />
            <Picker.Item label="Accident" value="Accident" />
            <Picker.Item label="Road Block" value="Road Block" />
            <Picker.Item label="Construction" value="Construction" />
            <Picker.Item label="Rain" value="Rain" />
            <Picker.Item label="Others" value="Others" />
          </Picker>
        </View>

        <Text style={styles.subtitle}>Crowd Status</Text>
        <View style={styles.radioGroup}>
          <RadioButton.Group
            onValueChange={value => setCrowdLevel(value)}
            value={crowdLevel}
          >
            <View style={styles.radioButton}>
              <RadioButton value="light" color="green" />
              <Text style={styles.radioLabel}>Light</Text>
            </View>
            <View style={styles.radioButton}>
              <RadioButton value="medium" color="yellow" />
              <Text style={styles.radioLabel}>Medium</Text>
            </View>
            <View style={styles.radioButton}>
              <RadioButton value="heavy" color="red" />
              <Text style={styles.radioLabel}>Heavy</Text>
            </View>
          </RadioButton.Group>
        </View>

        <TextInput
          label="Additional Comments (Optional)"
          value={comment}
          onChangeText={setComment}
          mode="outlined"
          style={styles.input}
        />

        <Button mode="contained" onPress={handleSubmit} style={styles.button}>
          Submit Update
        </Button>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalView}>
          <Text style={styles.modalText}>Your report has been submitted successfully.</Text>
          <TouchableOpacity
            style={styles.buttonClose}
            onPress={closeModal}
          >
            <Text style={styles.textStyle}>OK</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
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
  backButton: {
    position: 'absolute',
    top: 70,
    left: 10,
    padding: 10, // Add padding for better touch area
  },
  titleContainer: {
    marginTop: 210, // Adjusted to move the title down
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'flex-start',
    fontFamily: 'sans-serif',
  },
  scrollContainer: {
    paddingBottom: 100, // Add padding to the bottom for better scrolling experience
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  input: {
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
    paddingVertical: 8,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
    borderRadius: 5,
    padding: 10,
  },
  textStyle: {
    color: 'white',
    textAlign: 'center',
  },
  radioGroup: {
    marginVertical: 10,
    padding: 10,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  radioLabel: {
    marginLeft: 10,
    fontSize: 16,
  },
});
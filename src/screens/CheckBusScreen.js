import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { IconButton, Button } from "react-native-paper";

export default function CheckBusScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <IconButton
        icon="chevron-left"
        size={30}
        onPress={() => {
          console.log("Back button pressed in check page");
          navigation.goBack();
        }}
        style={styles.backButton}
      />
      <Text style={styles.header}>Checking Bus Status</Text>

      {/* Notification Boxes */}
      <View style={styles.notificationBox}>
        <Text style={styles.notificationText}>Bus arrived at Banashankari.</Text>
      </View>
      <View style={styles.notificationBox}>
        <Text style={styles.notificationText}>One user mentioned the bus is delayed by 5 mins because of traffic at Janta Bazaar.</Text>
      </View>
      <View style={styles.notificationBox}>
        <Text style={styles.notificationText}>The bus is 3 stops away....</Text>
      </View>

      {/* Update Now Button */}
      <Button
        mode="outlined"
        onPress={() => {navigation.navigate('UpdateBus'); }}
        style={styles.button}
      >
        Update Now
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDE7F6",
    padding: 20,
    justifyContent: "flex-start",
  },
  header: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4A148C",
    textAlign: "center",
    marginBottom: 50,
  },
  notificationBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 15,
  },
  notificationText: {
    fontSize: 20,
    color: "#4A148C",
  },
  button: {
    backgroundColor: "#7E57C2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
});
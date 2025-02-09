import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';

export default function NotificationScreen({ navigation }) {
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Update Available', message: 'A new version of the app is available!', time: '2h ago' },
    { id: '2', title: 'New Feature!', message: 'Check out the latest tracking feature.', time: '1 day ago' },
    { id: '3', title: 'Reminder', message: 'Don’t forget to log your delays today.', time: '3 days ago' },
  ]);

  const clearNotifications = () => setNotifications([]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Notifications</Text>

      {notifications.length === 0 ? (
        <Text style={styles.noNotifications}>No new notifications</Text>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <Card.Title title={item.title} subtitle={item.time} />
              <Card.Content>
                <Text>{item.message}</Text>
              </Card.Content>
            </Card>
          )}
        />
      )}  
      <Button mode="contained" onPress={() => navigation.goBack()} style={styles.button}>
        Back to Home
      </Button>
      <Button mode="contained" onPress={clearNotifications} style={styles.clearButton}>
        Clear All
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    marginBottom: 10,
    padding: 10,
  },
  noNotifications: {
    fontSize: 16,
    color: 'gray',
    textAlign: 'center',
    marginTop: 20,
  },
  clearButton: {
    marginTop: 20,
  },
});

import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { IconButton } from 'react-native-paper'; // Import IconButton for the back arrow

const MapScreen = ({ navigation }) => {
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [mapRegion, setMapRegion] = useState(null);
  const mapRef = useRef(null); // Ref for the map

  const GRAPHHOPPER_API_KEY = '20ac1dc9-3588-4f8f-b63e-efe42faff96c'; // Replace with your actual key

  // Manually enter source and destination coordinates
  const sourceLatitude = 12.9255; // Example: Bangalore latitude
  const sourceLongitude = 77.5468; // Example: Bangalore longitude
  const destinationLatitude = 12.9351; // Example: Hyderabad latitude
  const destinationLongitude = 77.5360; // Example: Hyderabad longitude

  useEffect(() => {
    // Set initial map region centered on the source (adjust zoom as needed)
    setMapRegion({
      latitude: sourceLatitude,
      longitude: sourceLongitude,
      latitudeDelta: 0.5, // Adjust for zoom level
      longitudeDelta: 0.5,
    });

    getRoute(); // Call getRoute when the component mounts
  }, []);

  const getRoute = async () => {
    try {
      const routeUrl = `https://graphhopper.com/api/1/route?point=${sourceLatitude},${sourceLongitude}&point=${destinationLatitude},${destinationLongitude}&vehicle=car&routeAttributes=points&key=${GRAPHHOPPER_API_KEY}`;

      const routeResponse = await fetch(routeUrl);

      if (routeResponse.ok) {
        const routeData = await routeResponse.json();

        if (routeData.paths && routeData.paths.length > 0) {
          const points = routeData.paths[0].points;
          const decodedPolyline = decodePolyline(points);
          setRouteCoordinates(decodedPolyline);

          // Fit the map to the route (optional, but improves UX)
          if (mapRef.current) {
            mapRef.current.fitToCoordinates(decodedPolyline, {
              edgePadding: { top: 50, right: 50, bottom: 50, left: 50 }, // Padding around the route
            });
          }
        } else {
          alert('Route not found.');
        }
      } else {
        alert(`Error: ${routeResponse.status}`);
      }
    } catch (error) {
      console.error('Error in getRoute:', error);
      alert(error.message);
    }
  };

  const decodePolyline = (encoded) => {
    const poly = [];
    let index = 0, len = encoded.length;
    let lat = 0, lng = 0;

    while (index < len) {
      let b, shift = 0, result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlat = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = encoded.charCodeAt(index ++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);

      let dlng = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
      lng += dlng;

      poly.push({ latitude: lat / 1E5, longitude: lng / 1E5 });
    }
    return poly;
  };

  return (
    <View style={styles.container}>
      {/* Back Arrow */}
      <View style={styles.backButtonContainer}>
        <IconButton
          icon="chevron-left"
          size={20}
          onPress={() => {
            console.log("Back button pressed in MapScreen");
            navigation.goBack();
          }}
          iconColor="#FFFFFF" // Set the icon color to white
        />
      </View>
      <MapView
        ref={mapRef} // Set the ref
        style={styles.map}
        region={mapRegion}
      >
        <Polyline coordinates={routeCoordinates} strokeColor="blue" strokeWidth={3} />
        <Marker coordinate={{ latitude: sourceLatitude, longitude: sourceLongitude }} title="Source" />
        <Marker coordinate={{ latitude: destinationLatitude, longitude: destinationLongitude }} title="Destination" />
      </MapView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('check')}>
          <Text style={styles.buttonText}>Check</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('update')}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  backButtonContainer: {
    position: 'absolute',
    top: 50,
    left: 5,
    zIndex: 1, // Ensure the button is above the map
    padding: 10, // Add padding for better touch area
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    borderRadius: 30, // Make it circular
    shadowColor: '#000', // Shadow color
    shadowOffset: { width: 0, height: 2 }, // Shadow offset
    shadowOpacity: 0.3, // Shadow opacity
    shadowRadius: 1, // Shadow radius
    elevation: 5, // For Android shadow
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#fff',
  },
  button: {
    flex: 1,
    margin: 5,
    padding: 15,
    backgroundColor: '#603F8b',
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default MapScreen;
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignupScreen';
import SplashScreen from '../screens/Splashscreen';
import FeedbackScreen from '../screens/FeedbackScreen'; 
import CheckBusScreen from '../screens/CheckBusScreen'; 
import UpdateBusScreen from '../screens/UpdateBusScreen';
import MapScreen from '../../../my-app/src/screens/mapscreen'; 
//import UpdateBusScreen from '../screens/UpdateBusScreen'; 


const Stack = createStackNavigator();

export default function AppNavigator() {
    return (
<NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="Signup" component={SignUpScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Feedback" component={FeedbackScreen} options={{ headerShown: false }} />
        <Stack.Screen name="check" component={CheckBusScreen} options={{ headerShown: false }} />
        <Stack.Screen name="update" component={UpdateBusScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Map" component={MapScreen} options={{ headerShown: false }}/>  

      </Stack.Navigator>
        </NavigationContainer>
      );
}

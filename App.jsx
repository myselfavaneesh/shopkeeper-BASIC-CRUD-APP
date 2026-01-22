import React from 'react';
// import { NavigationContainer } from '@react-navigation/native'
// import BottomTabs from './src/Navigation/BottomTabs.jsx';
import HomeScreen from './src/screens/HomeScreen';

const App = () => {
  console.log("App Loaded");
  return (
    // <NavigationContainer>
    //   <BottomTabs />
    // </NavigationContainer>
    <HomeScreen />
  )

}

export default App;
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Screen1_TitleSlide from './screens/Screen1_TitleSlide';
import Screen2_ProblemObjectives from './screens/Screen2_ProblemObjectives';
import Screen3_UserPersona from './screens/Screen3_UserPersona';
import Screen4_AEIOU from './screens/Screen4_AEIOU';
import Screen5_EmpathyJourney from './screens/Screen5_EmpathyJourney';
import Screen6_IdeationScamper from './screens/Screen6_IdeationScamper';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Screen1_TitleSlide">
        <Stack.Screen name="Screen1_TitleSlide" component={Screen1_TitleSlide} />
        <Stack.Screen name="Screen2_ProblemObjectives" component={Screen2_ProblemObjectives} />
        <Stack.Screen name="Screen3_UserPersona" component={Screen3_UserPersona} />
        <Stack.Screen name="Screen4_AEIOU" component={Screen4_AEIOU} />
        <Stack.Screen name="Screen5_EmpathyJourney" component={Screen5_EmpathyJourney} />
        <Stack.Screen name="Screen6_IdeationScamper" component={Screen6_IdeationScamper} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
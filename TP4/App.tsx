import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import HomeScreen from "./src/screens/HomeScreen";

const App = () => (
  <SafeAreaProvider>
    <StatusBar style="light" />
    <HomeScreen />
  </SafeAreaProvider>
);

export default App;
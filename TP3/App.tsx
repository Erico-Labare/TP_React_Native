import React from "react";

import { StatusBar } from "expo-status-bar";

import { FavorisProvider } from "./src/context/FavorisContext";
import HomeScreen from "./src/screens/HomeScreen";

export default function App() {
  return (
    <FavorisProvider>
      <StatusBar style="light" backgroundColor="#2563EB" />

      <HomeScreen />
    </FavorisProvider>
  );
}

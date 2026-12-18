import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';


function Compteur({ titre, pas, valeur, onIncrement, onReset }) {
  return (
    <View>
      <Text>
        {titre} : {valeur}
      </Text>

      <View>
        <Button
          title={`+ ${pas} `}
          onPress={onIncrement}
        />

        <Button
          title="-"
          onPress={() => onReset(Math.max(0, valeur - pas))}
        />

        <Button
          title="Reset"
          onPress={() => onReset(0)}
        />
      </View>

      {valeur >= 10 && <Text>Bravo !</Text>}
    </View>
  );
}


export default function App() {

  const [pommes, setPommes] = useState(0);
  const [oranges, setOranges] = useState(0);
  const [bananes, setBananes] = useState(0);

  const [secondes, setSecondes] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondes(s => s + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);


  const total = pommes + oranges + bananes;

  return (
    <View style={styles.container}>

      {/* Partie 1 : Présentation */}
      <Text style={styles.title}>
        Bonjour, je m'appelle Abel Correia
      </Text>

      <Text>
        Formation React Native
      </Text>

      {/* Partie 2 : Compteur simple */}
      <Text >
        Compteur simple
      </Text>

      <Text>
        Valeur : {pommes}
      </Text>

      <View>
        <Button
          title="+1"
          onPress={() => setPommes(p => p + 1)}
        />

        <Button
          title="-1"
          onPress={() => setPommes(p => Math.max(0, p - 1))}
        />

        <Button
          title="Reset"
          onPress={() => setPommes(0)}
        />
      </View>

      {/* Partie 3 : Compteurs avec props */}
      <Text style={styles.section}>
        Mes compteurs
      </Text>

      <Compteur
        titre="Pommes"
        pas={1}
        valeur={pommes}
        onIncrement={() => setPommes(p => p + 1)}
        onReset={setPommes}
      />

      <Compteur
        titre="Oranges"
        pas={5}
        valeur={oranges}
        onIncrement={() => setOranges(o => o + 5)}
        onReset={setOranges}
      />

      <Compteur
        titre="Bananes"
        pas={10}
        valeur={bananes}
        onIncrement={() => setBananes(b => b + 10)}
        onReset={setBananes}
      />

      {/* Partie 4 : useEffect */}
      <Text>
        Temps écoulé : {secondes} secondes
      </Text>

      {/* Défi bonus */}
      <Text>
        Total : {total}
      </Text>

    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'blue',
  },
});
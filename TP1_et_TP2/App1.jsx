import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';

// Ici l'exercices été de faire une page de profile classique avec une forme d'interface demandé


export default function App1() {
    return (
        <View style={styles.container}>

            {/* Cadre principal */}
            <View style={styles.cadre}>

                {/* Photo */}
                <Image
                    source={require('./photo.png')}
                    style={styles.photo}
                />

                {/* Informations */}
                <View style={styles.informations}>
                    <Text>Nom : Dupont</Text>
                    <Text>Prénom : Jean</Text>
                    <Text>Formation : React Native</Text>
                    <Text>Email : jean.dupont@email.com</Text>
                </View>

            </View>

            {/* Bouton Contact */}
            <View style={styles.bouton}>
                <Button
                    title="Contact"
                    onPress={() => console.log('Bouton Contact cliqué !')}
                />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    cadre: {
        width: '100%',
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
    },

    photo: {
        width: 120,
        height: 120,
        borderRadius: 60,
        resizeMode: 'cover',
        marginBottom: 20,
    },

    informations: {
        width: '100%',
        alignItems: 'flex-start',
        gap: 10,
    },

    bouton: {
        marginTop: 20,
        width: 150,
    },

});
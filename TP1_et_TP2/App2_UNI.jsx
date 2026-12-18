import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TextInput,
    Button,
    FlatList,
    Pressable,
    StyleSheet,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


// Ici on essayai de faire le TP2

const Stack = createNativeStackNavigator();

const produits = [
    {
        id: '1',
        nom: 'Ordinateur',
        prix: 899,
        description: 'Ordinateur portable performant.',
    },
    {
        id: '2',
        nom: 'Téléphone',
        prix: 599,
        description: 'Smartphone dernière génération.',
    },
    {
        id: '3',
        nom: 'Tablette',
        prix: 399,
        description: 'Tablette tactile polyvalente.',
    },
    {
        id: '4',
        nom: 'Casque audio',
        prix: 89,
        description: 'Casque avec réduction de bruit.',
    },
    {
        id: '5',
        nom: 'Clavier',
        prix: 49,
        description: 'Clavier mécanique.',
    },
];

function ProfilScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.carte}>

                <Image
                    source={{ uri: 'https://picsum.photos/200' }}
                    style={styles.photo}
                />

                <Text style={styles.nom}>Jean Dupont</Text>

                <Text style={styles.formation}>
                    Formation React Native
                </Text>

                <View style={styles.actions}>
                    <Pressable
                        style={styles.action}
                        onPress={() => console.log('Appeler')}
                    >
                        <Text>Appeler</Text>
                    </Pressable>

                    <Pressable
                        style={styles.action}
                        onPress={() => console.log('Message')}
                    >
                        <Text>Message</Text>
                    </Pressable>

                    <Pressable
                        style={styles.action}
                        onPress={() => console.log('Suivre')}
                    >
                        <Text>Suivre</Text>
                    </Pressable>
                </View>

            </View>
        </View>
    );
}

function InscriptionScreen() {
    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [message, setMessage] = useState('');
    const [succes, setSucces] = useState(false);

    const valider = () => {
        if (
            nom.trim() === '' ||
            email.trim() === '' ||
            motDePasse.trim() === ''
        ) {
            setMessage('Veuillez remplir tous les champs.');
            setSucces(false);
        } else {
            setMessage(`Bienvenue, ${nom} !`);
            setSucces(true);
        }
    };

    return (
        <ScrollView
            contentContainerStyle={styles.formulaire}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.titre}>Inscription</Text>

            <TextInput
                style={styles.input}
                placeholder="Nom"
                value={nom}
                onChangeText={setNom}
            />

            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Mot de passe"
                value={motDePasse}
                onChangeText={setMotDePasse}
                secureTextEntry
            />

            <Button title="Valider" onPress={valider} />

            {message !== '' && (
                <Text style={succes ? styles.succes : styles.erreur}>
                    {message}
                </Text>
            )}
        </ScrollView>
    );
}

function AccueilScreen({ navigation }) {
    const [recherche, setRecherche] = useState('');

    const produitsFiltres = produits.filter(produit =>
        produit.nom.toLowerCase().includes(recherche.toLowerCase())
    );

    return (
        <View style={styles.accueil}>

            <View style={styles.navigation}>
                <Button
                    title="Profil"
                    onPress={() => navigation.navigate('Profil')}
                />

                <Button
                    title="Inscription"
                    onPress={() => navigation.navigate('Inscription')}
                />
            </View>

            <Text style={styles.titre}>Nos produits</Text>

            <TextInput
                style={styles.input}
                placeholder="Rechercher un produit..."
                value={recherche}
                onChangeText={setRecherche}
            />

            <FlatList
                data={produitsFiltres}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={
                    <Text>Aucun produit trouvé.</Text>
                }
                renderItem={({ item }) => (
                    <Pressable
                        style={styles.produit}
                        onPress={() =>
                            navigation.navigate('Détails', {
                                produit: item,
                            })
                        }
                    >
                        <Text style={styles.produitNom}>
                            {item.nom}
                        </Text>

                        <Text>{item.prix} €</Text>
                    </Pressable>
                )}
            />

        </View>
    );
}

function DetailsScreen({ route }) {
    const { produit } = route.params;

    return (
        <View style={styles.container}>
            <View style={styles.carte}>

                <Text style={styles.titre}>
                    {produit.nom}
                </Text>

                <Text style={styles.prix}>
                    Prix : {produit.prix} €
                </Text>

                <Text style={styles.description}>
                    {produit.description}
                </Text>

            </View>
        </View>
    );
}

export default function App2() {
    return (
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen
                    name="Accueil"
                    component={AccueilScreen}
                    options={{ title: 'Accueil' }}
                />

                <Stack.Screen
                    name="Profil"
                    component={ProfilScreen}
                    options={{ title: 'Mon profil' }}
                />

                <Stack.Screen
                    name="Inscription"
                    component={InscriptionScreen}
                    options={{ title: 'Inscription' }}
                />

                <Stack.Screen
                    name="Détails"
                    component={DetailsScreen}
                    options={({ route }) => ({
                        title: route.params.produit.nom,
                    })}
                />

            </Stack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },

    carte: {
        width: '100%',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        elevation: 3,
    },

    photo: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 15,
    },

    nom: {
        fontSize: 22,
        fontWeight: 'bold',
    },

    formation: {
        color: 'gray',
        marginTop: 5,
    },

    actions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginTop: 20,
    },

    action: {
        flex: 1,
        alignItems: 'center',
        padding: 10,
        marginHorizontal: 3,
        backgroundColor: '#ddd',
        borderRadius: 8,
    },

    formulaire: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },

    titre: {
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        backgroundColor: 'white',
    },

    erreur: {
        color: 'red',
        marginTop: 15,
    },

    succes: {
        color: 'green',
        marginTop: 15,
    },

    accueil: {
        flex: 1,
        padding: 20,
    },

    navigation: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },

    produit: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        marginBottom: 10,
        backgroundColor: 'white',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
    },

    produitNom: {
        fontSize: 17,
        fontWeight: 'bold',
    },

    prix: {
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 15,
    },

    description: {
        fontSize: 16,
        color: 'gray',
    },

});
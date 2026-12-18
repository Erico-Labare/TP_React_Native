
import React, { useState, useEffect } from 'react';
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


// Ici on essayai de faire le TP2 mais avec des données issue de "Fake Store API"

const Stack = createNativeStackNavigator();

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

// Écran d'accueil avec les produits
function AccueilScreen({
    navigation,
    produits,
    erreurProduits,
    loadingProduits
}) {
    const [recherche, setRecherche] = useState('');

    const produitsFiltres = produits.filter(produit =>
        produit.title.toLowerCase().includes(recherche.toLowerCase())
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

                <Button
                    title="Utilisateurs"
                    onPress={() => navigation.navigate('Utilisateurs')}
                />
            </View>

            <Text style={styles.titre}>Nos produits</Text>

            <TextInput
                style={styles.input}
                placeholder="Rechercher un produit..."
                value={recherche}
                onChangeText={setRecherche}
            />

            {loadingProduits ? (
                <Text>Chargement des produits...</Text>
            ) : erreurProduits ? (
                <Text style={styles.erreur}>
                    Erreur : {erreurProduits}
                </Text>
            ) : (
                <FlatList
                    data={produitsFiltres}
                    keyExtractor={(item) => item.id.toString()}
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
                            <View style={styles.produitInfo}>
                                <Text style={styles.produitNom}>
                                    {item.title}
                                </Text>

                                <Text>{item.price} €</Text>
                            </View>

                            <Image
                                source={{ uri: item.image }}
                                style={styles.produitImage}
                            />
                        </Pressable>
                    )}
                />
            )}

        </View>
    );
}

// Écran affichant les utilisateurs récupérés depuis l'API
function UtilisateursScreen({ users, erreurUsers, loadingUsers }) {

    return (
        <View style={styles.accueil}>

            <Text style={styles.titre}>Nos utilisateurs</Text>

            {loadingUsers ? (
                <Text>Chargement des utilisateurs...</Text>
            ) : erreurUsers ? (
                <Text style={styles.erreur}>
                    Erreur : {erreurUsers}
                </Text>
            ) : (
                <FlatList
                    data={users}
                    keyExtractor={(item) => item.id.toString()}
                    ListEmptyComponent={
                        <Text>Aucun utilisateur trouvé.</Text>
                    }
                    renderItem={({ item }) => (
                        <View style={styles.utilisateur}>

                            <Text style={styles.produitNom}>
                                {item.name.firstname} {item.name.lastname}
                            </Text>

                            <Text>
                                Identifiant : {item.username}
                            </Text>

                            <Text>
                                Email : {item.email}
                            </Text>

                            <Text>
                                Téléphone : {item.phone}
                            </Text>

                        </View>
                    )}
                />
            )}

        </View>
    );
}

function DetailsScreen({ route }) {
    const { produit } = route.params;

    return (
        <View style={styles.container}>
            <View style={styles.carte}>

                <Image
                    source={{ uri: produit.image }}
                    style={styles.imageDetails}
                />

                <Text style={styles.titre}>
                    {produit.title}
                </Text>

                <Text style={styles.prix}>
                    Prix : {produit.price} €
                </Text>

                <Text style={styles.description}>
                    {produit.description}
                </Text>

            </View>
        </View>
    );
}

export default function App2() {

    // États pour les produits
    const [produits, setProduits] = useState([]);
    const [erreurProduits, setErreurProduits] = useState(null);
    const [loadingProduits, setLoadingProduits] = useState(true);

    // États pour les utilisateurs
    const [users, setUsers] = useState([]);
    const [erreurUsers, setErreurUsers] = useState(null);
    const [loadingUsers, setLoadingUsers] = useState(true);

    useEffect(() => {

        // Fonction pour charger les produits
        const chargerProduits = async () => {
            try {
                const res = await fetch(
                    'https://fakestoreapi.com/products'
                );

                if (!res.ok) {
                    throw new Error(
                        'Erreur lors du chargement des produits.'
                    );
                }

                const data = await res.json();

                setProduits(data);

            } catch (error) {
                setErreurProduits(error.message);
            } finally {
                setLoadingProduits(false);
            }
        };

        // Fonction pour charger les utilisateurs
        const chargerUtilisateurs = async () => {
            try {
                const res = await fetch(
                    'https://fakestoreapi.com/users'
                );

                if (!res.ok) {
                    throw new Error(
                        'Erreur lors du chargement des utilisateurs.'
                    );
                }

                const data = await res.json();

                setUsers(data);

            } catch (error) {
                setErreurUsers(error.message);
            } finally {
                setLoadingUsers(false);
            }
        };

        // Lancement des deux chargements
        chargerProduits();
        chargerUtilisateurs();

    }, []);

    return (
        <NavigationContainer>
            <Stack.Navigator>

                <Stack.Screen
                    name="Accueil"
                    options={{ title: 'Accueil' }}
                >
                    {(props) => (
                        <AccueilScreen
                            {...props}
                            produits={produits}
                            erreurProduits={erreurProduits}
                            loadingProduits={loadingProduits}
                        />
                    )}
                </Stack.Screen>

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
                    name="Utilisateurs"
                    options={{ title: 'Utilisateurs' }}
                >
                    {() => (
                        <UtilisateursScreen
                            users={users}
                            erreurUsers={erreurUsers}
                            loadingUsers={loadingUsers}
                        />
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="Détails"
                    component={DetailsScreen}
                    options={({ route }) => ({
                        title: route.params.produit.title,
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

    produitInfo: {
        flex: 1,
        marginRight: 10,
    },

    produitNom: {
        fontSize: 17,
        fontWeight: 'bold',
    },

    produitImage: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
    },

    imageDetails: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        marginBottom: 20,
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

    utilisateur: {
        padding: 15,
        marginBottom: 10,
        backgroundColor: 'white',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
    },

});

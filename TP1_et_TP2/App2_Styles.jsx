import { StyleSheet } from 'react-native';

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

export default styles;
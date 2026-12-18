1. Pourquoi ne peut-on pas rendre la fonction passée à useEffect directement async ?
- Car useEffect à besoin d'une fonction qui est forcément synchrone. C'est plus simple de créer une fonction asynchrone à l'intérieur de useEffect et de l'appeler ensuite.
2. Quel problème résout useContext par rapport au passage de props de parent en
enfant ?
- avec useContexte, on a pas besoin de passer les props de parent en enfant, on peut directement accéder aux données du contexte depuis n'importe quel composant enfant.
3. Pourquoi AsyncStorage ne stocke-t-il que des chaînes de caractères, et que faut-il faire pour un tableau ?
- AsyncStorage ne stocke que des chaînes de caractères car il est basé sur un système de clé-valeur "simple". Pour stocker un tableau, il faut le convertir en JSON avant de le stocker.
4. Quel bénéfice concret apporte TypeScript quand on utilise des données venant d'une API ?
- TypeScript permet de typer les données venant d'une API, ce qui permet de détecter les erreurs de type au moment de la compilation.
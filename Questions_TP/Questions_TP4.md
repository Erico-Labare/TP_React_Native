1) Pourquoi copier la photo ? 
- Car il faut une copie de la photo, au cas où le cache est vidé et qu'on perd l'accès à l'original.
2) Pourquoi useRef pour la caméra ? 
- Car on n'est pas obligé de généré un nouveau rendu du composant pour accéder à la caméra, useRef garde la caméra en mémoire et permet d'appeler ses méthodes directement dessus.
3) Pourquoi deux stockages ?
- Car le stockage interne est limité et peut être vidé par le système, alors que le stockage externe est plus grand et persistant.
4) Que vaut le niveau de batterie s’il est inconnu ?
- Il sera égale à -1 et justife le le test avant de calculer le pourcentage.
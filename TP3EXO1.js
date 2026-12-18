const produits = [
    { nom: "Clavier", prix: 250, stock: 10 },
    { nom: "Souris", prix: 120, stock: 0 },
    { nom: "Écran", prix: 1800, stock: 5 },
    { nom: "Casque", prix: 350, stock: 8 },
    { nom: "Webcam", prix: 450, stock: 0 }
];
//1
function afficherProduit(produit) {
    console.log(produit);
}
function afficherSiDisponible(produit) {
    if (produit.stock > 0) {
        console.log(produit);
    }
}
function afficherAvecReduction(produit) {
    console.log(produit.nom, produit.prix * 0.9);
}
function parcourirProduits(produits, callback) {
    for (let produit of produits) {
        callback(produit);
    }
}
parcourirProduits(produits, afficherProduit);
parcourirProduits(produits, afficherSiDisponible);
parcourirProduits(produits, afficherAvecReduction);
//2
function filtrerProduits(produits, condition) {
    let resultat = [];

    for (let produit of produits) {
        if (condition(produit)) {
            resultat.push(produit);
        }
    }
    return resultat;
}
console.log(filtrerProduits(produits,
    p => p.stock > 0));
console.log(filtrerProduits(produits,
    p => p.prix < 500));
console.log(filtrerProduits(produits,
    p => p.stock === 0));
    //3
    function transformerProduits(produits, callback) {
    let resultat = [];
    for (let produit of produits) {
        resultat.push(callback(produit));
    }
    return resultat;
}
console.log(transformerProduits(produits,
    p => p.nom));
console.log(transformerProduits(produits,
    p => p.prix * 0.8));
console.log(transformerProduits(produits,
    p => p.prix * p.stock));
    //4
    function disponible(produit) {
    return produit.stock > 0;
}
console.log(filtrerProduits(produits, disponible));
console.log(filtrerProduits(produits, function(p) {
    return p.stock > 0;
}));
console.log(filtrerProduits(produits,
    p => p.stock > 0));
    //5
produits.forEach(afficherProduit);
produits.forEach(afficherSiDisponible);
produits.forEach(afficherAvecReduction);
console.log(produits.filter(p => p.stock > 0));
console.log(produits.filter(p => p.prix < 500));
console.log(produits.filter(p => p.stock === 0));
console.log(produits.map(p => p.nom));
console.log(produits.map(p => p.prix * 0.8));
console.log(produits.map(p => p.prix * p.stock));
console.log(
    produits
        .filter(p => p.stock > 0 && p.prix < 500)
        .map(p => p.nom)
);

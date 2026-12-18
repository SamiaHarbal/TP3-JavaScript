//1
function fraisCarte(montant) {
    return montant * 0.02;
}

function fraisWallet(montant) {
    return montant * 0.01;
}

function fraisLivraison(montant) {
    return 20;
}
//2
function effectuerPaiement(montant, calculerFrais) {
    if (montant <= 0) {
        console.log("Erreur : montant invalide");
        return;
    }

    let frais = calculerFrais(montant);
    let total = montant + frais;

    console.log("Montant initial :", montant);
    console.log("Frais :", frais);
    console.log("Total :", total);
}
//3
effectuerPaiement(1000, fraisCarte);
effectuerPaiement(1000, fraisWallet);
effectuerPaiement(1000, fraisLivraison);
//4
function fraisVirement(montant) {
    return 0;
}

effectuerPaiement(1000, fraisVirement);
//5
function effectuerPaiement(montant, calculerFrais, confirmer) {
    if (montant <= 0) {
        console.log("Erreur : montant invalide");
        return;
    }

    let frais = calculerFrais(montant);
    let total = montant + frais;

    console.log("Montant initial :", montant);
    console.log("Frais :", frais);
    console.log("Total :", total);

    if (confirmer) {
        confirmer(total);
    }
}

function confirmerEmail(total) {
    console.log("Email : Paiement confirmé de", total, "DH");
}

function confirmerSMS(total) {
    console.log("SMS : Paiement confirmé de", total, "DH");
}

effectuerPaiement(1000, fraisCarte, confirmerEmail);
effectuerPaiement(500, fraisWallet, confirmerSMS);
//6
effectuerPaiement(
    1000,

    function(montant) {
        return montant * 0.02;
    },

    total => console.log("Paiement confirmé :", total)
);

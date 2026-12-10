function creaProdotto(id, nome, prezzo, quantita, isPrime) {
    return {
        id: id,
        nome: nome,
        prezzo: prezzo,
        quantita: quantita,
        isPrime: isPrime
    };
}

function aggiungiAlCarrello(carrello, prodotto) {
    for (let i = 0; i < carrello.length; i++) {
        if (carrello[i].id === prodotto.id) {
            carrello[i].quantita += prodotto.quantita;
            console.log("Quantità aggiornata per il prodotto: " + prodotto.nome + " (" + carrello[i].quantita + ")");
            return;
        }
    }
    if (prodotto.isPrime) {
        carrello.unshift(prodotto);
        console.log("Inserito in cima al carrello: " + prodotto.nome + "(" + prodotto.prezzo + "€ x " + prodotto.quantita + ")");
    } else {
        carrello.push(prodotto);
        console.log("Aggiunto al carrello: " + prodotto.nome + "(" + prodotto.prezzo + "€ x " + prodotto.quantita + ")");
    }
}

function rimuoviUltimoProdotto(carrello) {
    if (carrello.length === 0) {
        console.log("Il carrello è vuoto. Nessun prodotto da rimuovere.");
        return;
    }
    const ultimoProdotto = carrello.pop();
    console.log("Rimosso dal carrello: " + ultimoProdotto.nome);
}

function cercaProdotto(carrello, nomeCercato) {
    for (let i = 0; i < carrello.length; i++) {
        if (nomeCercato === carrello[i].nome) {
            console.log("Trovato: " + carrello[i].nome + "|" + carrello[i].prezzo + "€ | Qtà: " + carrello[i].quantita + " | Prime: " + carrello[i].isPrime);
            return;
        }
    }
    console.log("Nessun prodotto trovato con nome: " + nomeCercato);
}

function renderCarrello(carrello) {
    if (carrello.length === 0) {
        console.log("Il carrello è vuoto.");
        return;
    }
    console.log("Articoli nel carrello: " + carrello.length);
    let totale = 0;
    for (let i = 0; i < carrello.length; i++) {
        totale += carrello[i].prezzo * carrello[i].quantita;
        console.log((i + 1) + ": " + carrello[i].nome + "- " + carrello[i].prezzo + "€ (Quantità: " + carrello[i].quantita + ")");
    }
    console.log("Totale: " + totale.toFixed(2) + "€");
}

let carrello = []; // Inizializza il carrello come array vuoto

// ==========================================
// TEST AUTOMATICO 
// ==========================================

console.log("=== 1. CREAZIONE ED INSERIMENTO PRODOTTI ===");
let p1 = creaProdotto(101, "Cavo HDMI 4K", 12.99, 2, false);        // Standard (va in fondo)
let p2 = creaProdotto(102, "Caricatore USB-C 65W", 29.99, 1, false); // Standard (va in fondo)
let p3 = creaProdotto(103, "Echo Dot 5ª Generazione", 49.99, 1, true); // PRIME (deve finire in cima)

// Inserimento passando l'array carrello come primo argomento
aggiungiAlCarrello(carrello, p1);
aggiungiAlCarrello(carrello, p2);
aggiungiAlCarrello(carrello, p3); // Prime: va in prima posizione!

console.log("\n=== 2. VERIFICA DUPLICATO ===");
let pDuplicato = creaProdotto(101, "Cavo HDMI 4K", 12.99, 1, false);
aggiungiAlCarrello(carrello, pDuplicato);

console.log("\n=== 3. RENDER CARRELLO  ===");
renderCarrello(carrello);

console.log("\n=== 4. RICERCA PRODOTTO ===");
cercaProdotto(carrello, "Echo Dot 5ª Generazione");
cercaProdotto(carrello, "Kindle Paperwhite");

console.log("\n=== 5. RIMUOVI ULTIMO PRODOTTO ===");
rimuoviUltimoProdotto(carrello); // Rimuove il Caricatore USB-C 65W (in fondo)

console.log("\n=== 6. RENDER FINALE CARRELLO ===");
renderCarrello(carrello);

console.log("\n=== 7. TEST CARRELLO VUOTO ===");

rimuoviUltimoProdotto(carrello);
rimuoviUltimoProdotto(carrello);
rimuoviUltimoProdotto(carrello);

renderCarrello(carrello);

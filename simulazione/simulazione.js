function creaBrano(id, titolo, artista, durataSecondi, isPrioritario){
    return {
        id:id,
        titolo:titolo,
        artista:artista,
        durataSecondi:durataSecondi,
        isPrioritario:isPrioritario
    }
}

function aggiungiInCoda(codaRiproduzione, brano){
    for(let i=0;i<codaRiproduzione.length;i++){
        if(codaRiproduzione[i].id===brano.id){
            console.log("ERRORE: Il brano è già presente in coda!" );
            return;
        }
    }
    
    if(brano.isPrioritario){
        codaRiproduzione.unshift(brano);
        console.log("Aggiunto in cima: " + brano.titolo );
    }
    else{
        codaRiproduzione.push(brano);
        console.log("Aggiunto in coda: " + brano.titolo );
    }
}

function annullaUltimoAggiunto(codaRiproduzione) {
    if(codaRiproduzione.length==0){
        console.log(" La coda è vuota, nessun brano da rimuovere.");
        return;
    }
    let branoRimosso = codaRiproduzione.pop();
    console.log("Rimosso dalla coda: " + branoRimosso.titolo + " - " + branoRimosso.artista);
}

function cercaBranoPerTitolo(codaRiproduzione, testoCercato){
    //let trovato = false;
    for(let i=0;i<codaRiproduzione.length;i++){
        let brano = codaRiproduzione[i];
        if(brano.titolo===testoCercato){
            console.log("Trovato: " + brano.titolo + " - " + brano.artista + " (" + brano.durataSecondi + ") [Id: " + brano.id + "]");
            return;
        }
    }
    //if(trovato===false){
        console.log("Nessun brano trovato con il titolo: " + testoCercato);
    //}
}

function renderPlayerWidget(codaRiproduzione){
    if(codaRiproduzione.length === 0){
        console.log("Non ci sono brani in coda.");
        return;
    }
    let totale = 0;
    for(let i=0;i<codaRiproduzione.length;i++){
        let brano = codaRiproduzione[i];
        console.log(i+1 + ". " + brano.titolo + " - " + brano.artista);
        totale += brano.durataSecondi;
    }
    console.log("Tempo totale di riproduzione: " + totale + " secondi.");
}

let codaRiproduzione = [];






// ========================================== 

// TEST AUTOMATICO WEB MUSIC PLAYER 

// ========================================== 

 

console.log("=== 1. CREAZIONE ED INSERIMENTO BRANI ==="); 

let b1 = creaBrano(101, "Bohemian Rhapsody", "Queen", 354, false); 

let b2 = creaBrano(102, "Imagine", "John Lennon", 183, false); 

let b3 = creaBrano(103, "Shape of You", "Ed Sheeran", 233, true); 

 

aggiungiInCoda(codaRiproduzione, b1); // Inserimento standard (va in fondo) 

aggiungiInCoda(codaRiproduzione, b2); // Inserimento standard (va in fondo) 

aggiungiInCoda(codaRiproduzione, b3); // Inserimento prioritario (deve finire in cima) 

console.log("\n=== 2. VERIFICA DUPLICATO (Deve fallire) ==="); 

let bDuplicato = creaBrano(101, "Bohemian Rhapsody", "Queen", 354, false); 

aggiungiInCoda(codaRiproduzione, bDuplicato); // Deve mostrare l'errore 

 

console.log("\n=== 3. RENDER PLAYER WIDGET ==="); 

renderPlayerWidget(codaRiproduzione); 

 

console.log("\n=== 4. RICERCA BRANO ==="); 

cercaBranoPerTitolo(codaRiproduzione, "Imagine"); 

cercaBranoPerTitolo(codaRiproduzione, "Canzone Inesistente"); 

 

console.log("\n=== 5. ANNULLA ULTIMO INSERITO ==="); 

annullaUltimoAggiunto(codaRiproduzione); // Rimuove Imagine (l'ultimo in fondo) 

 

console.log("\n=== 6. RENDER FINALE PLAYER ==="); 

renderPlayerWidget(codaRiproduzione); 
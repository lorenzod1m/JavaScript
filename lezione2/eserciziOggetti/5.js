function Indirizzo(via, citta){
    this.via = via;
    this.citta = citta;
}

function Studente(nome, cognome, matricola, indirizzo){
    this.nome = nome;
    this.cognome = cognome;
    this.matricola = matricola;
    this.indirizzo = indirizzo;
}

let indirizzo = new Indirizzo("Via Del Ridotto 13", "Torino");
let studente = new Studente("Dylan", "Kouassi",16,indirizzo);
alert("Ciao " + studente.nome + " " + studente.cognome);
alert("Indirizzo: " + studente.indirizzo.via + ", " + studente.indirizzo.citta);

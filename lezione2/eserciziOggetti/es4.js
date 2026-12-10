function Libro(titolo,autore,anno,prezzo) {
    this.titolo = titolo;
    this.autore = autore;
    this.anno = anno;
    this.prezzo=prezzo;
}

let libro = new Libro("Il sigonre degli anelli", "Tolkien",1954,25);
console.log(libro.titolo + ", " + libro.autore);
console.log(libro.prezzo);
libro.disponibile=true;
libro.prezzo=20;
libro["numero pagine"]=500;
console.log(libro["Numero di pagine"]);
function Libro(titolo, genere, anno) {
    this.titolo = titolo;
    this.genere = genere;
    this.anno = anno;
}

let libro = new Libro("Italiano","Grammatica", 2020);
alert(libro.titolo);
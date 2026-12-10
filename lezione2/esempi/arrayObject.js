function Studente(nome, cognome, anni){
    this.nome = nome;
    this.cognome = cognome;
    this.anni = anni;
}

function addStudent(array,nome,cognome,anni){
    let studente = new Studente(nome,cognome,anni);
    array.push(studente);
    return array;
}
let studenti =[];
addStudent(studenti,"Dylan","Kouassi",20);
console.log(addStudent(studenti,"Daniel","Alassan",20));
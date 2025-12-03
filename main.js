let gattitot = 12;

let gattifila = 7;

let numerofile = Math.floor(gattitot / gattifila);

console.log(numerofile);

let gattirimanenti = gattitot % gattifila;
console.log(gattirimanenti);

let gattimancanti = gattifila - gattirimanenti;
console.log(gattimancanti);

console.log(`ci sono ${numerofile} fila di gatti e ne mancano ${gattimancanti} per una nuova fila, con un avanzo di ${gattirimanenti}`);

var leyzi = prompt();

if (leyzi[0] === leyzi[0].toUpperCase()) {
  console.log(leyzi[0].toLowerCase() + leyzi.slice(1));
} else {
  console.log(leyzi[0].toUpperCase() + leyzi.slice(1));
}

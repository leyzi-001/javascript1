var a = prompt();

if (a[0] === a[0].toUpperCase()) {
  console.log(a[0].toLowerCase() + a.slice(1));
} else {
  console.log(a[0].toUpperCase() + a.slice(1));
}

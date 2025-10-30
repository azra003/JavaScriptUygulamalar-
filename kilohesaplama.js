let kilo = Number(prompt("KİLONUZU GİRİN: "));
let boy = Number(prompt("BOYUNUZU GİRİN : "));
let bki = kilo / (boy * boy);
if (bki <= 18.5) {
    alert("İDEAL KİLONUN ALTINDASINIZ.");
}
 else if (18.5 <= bki >= 24.9) {
    alert("İDEAL KİLODASINIZ.");
}
else if (25 <= bki >= 29.9) {
    alert("İDEAL KİLONUN ÜSTÜNDESİNİZ.");
}
else if(30 <= bki >= 39.9) {
    alert("OBEZ.");
}
else {
    alert("İDEAL KİLONUN ÇOK ÜZERİNDESİNİZ.");
}

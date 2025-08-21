var distancia = X;

if (distancia < 1000) {
    console.log("pie");
} else if (distancia < 10000) {
    console.log("bicicleta");
} else if (distancia < 30000) {
    console.log("colectivo");
} else if (distancia < 100000) {
    console.log("auto");
} else {
    console.log("avion");
}






Array ('9', '41', '17', '37', '28')

let numeros = ['9', '41', '17', '37', '28'];
let mayor = Math.max(...numeros.map(Number));
console.log(mayor);

let mayoresA20 = numeros.filter(num => Number(num) > 20);
console.log(mayoresA20);

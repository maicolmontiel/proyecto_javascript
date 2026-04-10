const productos = [
  { id: 1, nombre: "Mouse", precio: 50000, stock: 10, ventas: 12 },
  { id: 2, nombre: "Teclado", precio: 120000, stock: 5, ventas: 7 },
  { id: 3, nombre: "Monitor", precio: 800000, stock: 2, ventas: 4 },
  { id: 4, nombre: "USB", precio: 30000, stock: 0, ventas: 15 },
  { id: 5, nombre: "Diadema", precio: 90000, stock: 8, ventas: 6 }
];

function mostrar() {
  console.log(productos);
}

function stockBajo() {
  console.log(productos.filter(p => p.stock < 5));
}

function agotados() {
  console.log(productos.filter(p => p.stock === 0));
}

function inventarioTotal() {
  const total = productos.reduce((acc, p) => acc + (p.precio * p.stock), 0);
  console.log("Inventario:", total);
}

function totalVentas() {
  const total = productos.reduce((acc, p) => acc + p.ventas, 0);
  console.log("Ventas:", total);
}

function ordenarPrecio() {
  console.log([...productos].sort((a, b) => b.precio - a.precio));
}

function buscar(nombre) {
  const prod = productos.find(p => p.nombre === nombre);
  console.log(prod || "No encontrado");
}

function menu() {
  let opcion = 0;

  while (opcion !== 8) {
    console.log(`
1. Mostrar
2. Stock bajo
3. Agotados
4. Inventario
5. Ventas
6. Ordenar
7. Buscar Mouse
8. Salir
    `);

    opcion = Math.floor(Math.random() * 9);
    console.log("Opción:", opcion);

    switch (opcion) {
      case 1: mostrar(); break;
      case 2: stockBajo(); break;
      case 3: agotados(); break;
      case 4: inventarioTotal(); break;
      case 5: totalVentas(); break;
      case 6: ordenarPrecio(); break;
      case 7: buscar("Mouse"); break;
      case 8: console.log("Salir"); break;
      default: console.log("Error");
    }
  }
}

menu();
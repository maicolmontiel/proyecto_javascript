const aprendices = [
  { nombre: "Ana", nota: 4.5, programa: "ADSO" },
  { nombre: "Luis", nota: 2.8, programa: "ADSO" },
  { nombre: "Marta", nota: 3.7, programa: "Diseño Web" },
  { nombre: "Pedro", nota: 1.9, programa: "ADSO" },
  { nombre: "Sofía", nota: 5.0, programa: "Diseño Web" }
];

function mostrarTodos() {
  aprendices.forEach(a => console.log(a));
}

function aprobados() {
  console.log(aprendices.filter(a => a.nota >= 3));
}

function reprobados() {
  console.log(aprendices.filter(a => a.nota < 3));
}

function promedio() {
  const prom = aprendices.reduce((acc, a) => acc + a.nota, 0) / aprendices.length;
  console.log("Promedio:", prom);
}

function ordenar() {
  console.log([...aprendices].sort((a, b) => b.nota - a.nota));
}

function menu() {
  let opcion = 0;

  while (opcion !== 6) {
    console.log(`
1. Mostrar
2. Aprobados
3. Reprobados
4. Promedio
5. Ordenar
6. Salir
    `);

    opcion = Math.floor(Math.random() * 7);
    console.log("Opción:", opcion);

    switch (opcion) {
      case 1: mostrarTodos(); break;
      case 2: aprobados(); break;
      case 3: reprobados(); break;
      case 4: promedio(); break;
      case 5: ordenar(); break;
      case 6: console.log("Salir"); break;
      default: console.log("Error");
    }
  }
}

menu();

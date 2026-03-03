const tipo = document.getElementById("tipotorta");
const tamano = document.getElementById("tamanotorta");
const cantidadInput = document.getElementById("cantidad");
const agregarBtn = document.getElementById("agregarBtn");
const calcularBtn = document.getElementById("calcularBtn");
const totalpedido = document.getElementById("totalpedido");
const contenedorResumen = document.getElementById("contenedorResumen");
const resumenpedido = document.getElementById("resumenpedido");

let carrito = []; // 🔥 AQUÍ EL ARRAY

// Agregar producto
agregarBtn.addEventListener("click", function () {

  let preciounitario = 0;

  if (tamano.value === "pequena") {
    preciounitario = 30000;
  } else if (tamano.value === "mediana") {
    preciounitario = 50000;
  } else if (tamano.value === "grande") {
    preciounitario = 80000;
  }

  let cantidad = Number(cantidadInput.value);
  let subtotal = cantidad * preciounitario;

  let producto = {
    tipo: tipo.value,
    tamano: tamano.value,
    cantidad: cantidad,
    subtotal: subtotal
  };

  carrito.push(producto);

  console.log(carrito); // para ver en consola
});

// Calcular total general
calcularBtn.addEventListener("click", function () {

  if (carrito.length === 0) {
    return; // No muestra nada si no hay pedidos
  }

  let totalGeneral = 0;

  // Limpiar lista antes de volver a mostrar
  resumenpedido.innerHTML = "";

  for (let i = 0; i < carrito.length; i++) {
    totalGeneral += carrito[i].subtotal;

    let li = document.createElement("li");

    li.innerHTML = `
      <strong>Torta de ${carrito[i].tipo}</strong><br>
      Tamaño: ${carrito[i].tamano}<br>
      Cantidad: ${carrito[i].cantidad}<br>
      Subtotal: $${carrito[i].subtotal}
    `;

    resumenpedido.appendChild(li);
    totalpedido.textContent = "Total general: $" + totalGeneral;
  }

  

  // 👇 Mostrar resumen SOLO ahora
  contenedorResumen.style.display = "block";
});
const productos = [
  {
      nombre: "Camaro 2010",
      descripcion: "Carro deportivo que se destaca por su diseño icónico y motor potente.",
      precio: 25000, 
      imagen: "imagenes/camaro2010.jpg" 
  },
  {
      nombre: "Mustang 2009",
      descripcion: "El clásico muscle car americano con un motor V8 y un diseño agresivo.",
      precio: 22000, 
      imagen: "imagenes/mustan.jpeg" 
  },
  {
      nombre: "Challenger 2010",
      descripcion: "Potente y elegante, el Challenger es sinónimo de estilo y velocidad.",
      precio: 27000, 
      imagen: "imagenes/challenger.jpg" 
  }
];

const catalogo = document.getElementById('catalogo');


function crearTarjetaProducto(producto) {
  const card = document.createElement('div');
  card.className = 'producto-card';

  const imagen = document.createElement('img');
  imagen.src = producto.imagen;
  imagen.alt = producto.nombre;

  const titulo = document.createElement('h2');
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement('p');
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement('span');
  precio.className = 'precio';
  precio.textContent = `$${producto.precio.toFixed(2)}`;

  const boton = document.createElement('button');
  boton.className = 'btn-comprar';
  boton.textContent = 'Comprar';

  card.appendChild(imagen);
  card.appendChild(titulo);
  card.appendChild(descripcion);
  card.appendChild(precio);
  card.appendChild(boton);

  return card;
}

function renderizarCatalogo() {
  productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
  });
}

window.onload = renderizarCatalogo;

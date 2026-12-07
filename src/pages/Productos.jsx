
function Productos() {
  return (
    <section className="contenedor">
      <h1>Nuestros Productos</h1>

      <div className="productos">

        <div className="tarjeta">
          <h2>Laptop</h2>
          <p>Precio: S/ 2500</p>
          <button>Comprar</button>
        </div>

        <div className="tarjeta">
          <h2>Teclado</h2>
          <p>Precio: S/ 120</p>
          <button>Comprar</button>
        </div>

        <div className="tarjeta">
          <h2>Mouse</h2>
          <p>Precio: S/ 50</p>
          <button>Comprar</button>
        </div>

      </div>
    </section>
  );
}

export default Productos;

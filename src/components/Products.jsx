import '../styles/Products.css';

export default function Products() {
  const products = [
    {
      id: 1,
      name: 'The Classic Burger',
      description: 'Carne Angus, queso cheddar, lechuga fresca, tomate y salsa especial',
      price: '$12.99',
      image: 'https://loremflickr.com/450/450/burger?lock=2',
      badge: 'Clásico'
    },
    {
      id: 2,
      name: 'Truffle BBQ Burger',
      description: 'Carne premium, queso azul, huevo frito, tocino y salsa BBQ con trufa',
      price: '$18.99',
      image: 'https://loremflickr.com/450/450/burger?lock=3',
      badge: 'Premium'
    },
    {
      id: 3,
      name: 'Spicy Dragon',
      description: 'Carne picante, jalapeños, queso panela, aguacate y aioli de habanero',
      price: '$15.99',
      image: 'https://loremflickr.com/450/450/burger?lock=4',
      badge: 'Picante'
    },
    {
      id: 4,
      name: 'Veggie Delight',
      description: 'Hamburguesa de quinoa y lentejas, vegetales grillados, hummus casero',
      price: '$13.99',
      image: 'https://loremflickr.com/450/450/vegetable?lock=5',
      badge: 'Vegano'
    },
    {
      id: 5,
      name: 'Mushroom Madness',
      description: 'Carne de res, champiñones salteados, queso suizo, cebolla caramelizada',
      price: '$16.99',
      image: 'https://loremflickr.com/450/450/burger,cheese?lock=6',
      badge: 'Gourmet'
    },
    {
      id: 6,
      name: 'Double Stack Beast',
      description: 'Doble carne, doble queso, bacon, huevo y salsa casera',
      price: '$19.99',
      image: 'https://loremflickr.com/450/450/burger,bacon?lock=7',
      badge: 'Extra'
    }
  ];

  return (
    <section className="products" id="productos">
      <div className="products-container">
        <div className="section-header">
          <span className="badge-section">🍔 ESPECIALIDADES</span>
          <h2>Nuestro Menú Premium</h2>
          <p>Cada hamburguesa es una obra maestra hecha con ingredientes de primera calidad</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.name}
                  loading="lazy"
                />
                <div className="product-badge">{product.badge}</div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-footer">
                  <span className="price">{product.price}</span>
                  <button className="btn-add">Agregar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

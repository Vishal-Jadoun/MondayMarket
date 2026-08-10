import products from './data';

function Products() {
  return (
    <div>
      <h2>Our Products</h2>
      <ul>
        {products.map(product => (
        
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price.toFixed(2)}</p>
            </div>


        //   <li key={product.id}>
        //     <h3>{product.name}</h3>
        //     <p>{product.description}</p>
        //     <p>${product.price.toFixed(2)}</p>
        //   </li>
        ))}
      </ul>
    </div>
  )
}

export default Products
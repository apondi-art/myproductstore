

function ProductCard({ name, price, category, inStock, cartCount, onAdd, onRemove }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Category: {category}</p>
      <p>Price: KSh {price.toLocaleString()}</p>

      {inStock ? (
        <div>
          <button
            className={cartCount > 0 ? 'btn-added' : 'btn-add'}
            onClick={onAdd}
          >
            {cartCount === 0 ? 'Add to Cart' : `Added ${cartCount} times`}
          </button>

          {cartCount > 0 && (
            <button className="btn-remove" onClick={onRemove}>
              Remove
            </button>
          )}
        </div>
      ) : (
        <span className="out-of-stock">Out of Stock</span>
      )}
    </div>
  )
}

export default ProductCard

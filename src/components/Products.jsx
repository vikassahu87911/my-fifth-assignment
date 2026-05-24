import React from 'react'
import useFetch from '../hooks/useFetch'

export default function Products() {
  const { data, loading, error, refetch } = useFetch(
    'https://api.escuelajs.co/api/v1/products?limit=12'
  )

  return (
    <section className="products">
      <h1>Products</h1>

      {loading && <p>Loading products...</p>}

      {error && (
        <div className="error">
          <p>Error: {error.message}</p>
          <button onClick={refetch}>Retry</button>
        </div>
      )}

      {Array.isArray(data) && (
        <div className="product-grid">
          {data.map((p) => (
            <article className="product-card" key={p.id}>
              <div className="thumb">
                <img src={p.images && p.images[0]} alt={p.title} />
              </div>
              <h3 className="title">{p.title}</h3>
              <p className="price">${p.price}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

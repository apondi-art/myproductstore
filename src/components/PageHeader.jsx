
function PageHeader({ storeName, tagline, totalCartCount }) {
  return (
    <header className="page-header">
      <h1>{storeName}</h1>
      <p>{tagline}</p>
      {totalCartCount > 0 && (
        <p>🛒 Cart: {totalCartCount} item{totalCartCount !== 1 ? 's' : ''}</p>
      )}
    </header>
  )
}

export default PageHeader

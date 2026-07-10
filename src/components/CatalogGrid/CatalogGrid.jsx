import CardMovie from '../CardMovie/CardMovie'
import './CatalogGrid.css'

function CatalogGrid({ catalog }) {

  return (
    <section className="catalog-grid">
      <div className="container">
        <div className="catalog-grid__wrapper">
          {catalog.map((item) => (
            <CardMovie key={item.id} img={item.img} name={item.name} rating={item.rating} />
          ))}
        </div>
      </div>
    </section>
  )
}
  
export default CatalogGrid

import CardMovie from '../CardMovie/CardMovie'
import styles from './CatalogGrid.module.css'

function CatalogGrid({ catalog }) {

  return (
    <section className={styles['catalog-grid']}>
      <div className="container">
        <div className={styles['catalog-grid__wrapper']}>
          {catalog.map((item) => (
            <CardMovie key={item.id} img={item.img} name={item.name} rating={item.rating} />
          ))}
        </div>
      </div>
    </section>
  )
}
  
export default CatalogGrid

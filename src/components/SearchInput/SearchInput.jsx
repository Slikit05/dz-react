import styles from './SearchInput.module.css'

function SearchInput({ icon, placeholder }) {

  return (
    <label className={styles['search-input']}>
      { icon ? icon : null }
      <input type="text" placeholder={ placeholder } />
    </label>
  )
}

export default SearchInput

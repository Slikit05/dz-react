import './SearchInput.css'

function SearchInput({ icon, placeholder }) {

  return (
    <label className="search-input">
      { icon ? icon : null }
      <input type="text" placeholder={ placeholder } />
    </label>
  )
}

export default SearchInput

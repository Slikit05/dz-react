import styles from './Input.module.css'

function Input({ icon, placeholder, onChange, value }) {

  return (
    <label className={styles['input']}>
      { icon ? icon : null }
      <input type="text" placeholder={ placeholder } onChange={onChange} value={value} />
    </label>
  )
}

export default Input

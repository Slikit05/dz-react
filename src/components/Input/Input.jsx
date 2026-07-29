import styles from './Input.module.css'

function Input({ icon, placeholder, onChange }) {

  return (
    <label className={styles['input']}>
      { icon ? icon : null }
      <input type="text" placeholder={ placeholder } onChange={onChange} />
    </label>
  )
}

export default Input

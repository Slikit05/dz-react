import styles from './Button.module.css'

function Button({ children, click }) {

  return (
    <button className={styles.button} onClick={click}>
      { children }
    </button>
  )
}

export default Button

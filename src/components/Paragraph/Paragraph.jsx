import styles from './Paragraph.module.css'

function Paragraph({size=16, children}) {

  return (
    <p className={styles.paragraph} style={{fontSize: size + 'px'}}>{ children }</p>
  )
}

export default Paragraph

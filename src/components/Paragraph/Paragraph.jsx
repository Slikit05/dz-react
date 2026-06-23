import './Paragraph.css'

function Paragraph({size=16, children}) {

  return (
    <p className="paragraph" style={{fontSize: size + 'px'}}>{ children }</p>
  )
}

export default Paragraph

import { useState } from 'react'

const History = (props) => {
  if (props.allClicks.length === 0) {
    return (
      <div>
        Esta App se usa presionando los dos botones
      </div>
    )
  }
  return (
    <div>
      Historial del presionado de botones: {props.allClicks.join(' ')}
    </div>
  )

}
const Button = ({handleClick, text}) => <button onClick={handleClick}>{text}</button>


function App() {
  const [left, setLeft] = useState(0)
  const [right, setRigth] = useState(0)
  const [allClicks, setAll] = useState ([])
  const [total, setTotal] = useState(0)

  const handleLeftClick = () => {
    const left2 = left + 1
    setLeft(left2)
    setAll (allClicks.concat('L'))
    setTotal(left2 + right)

  }
   
  const handleRightClick = () => {
    const right2 = right + 1
    setRigth(right + 1)
    setAll(allClicks.concat('R'))
    setTotal(left + right2)
  }

  return(
    <div>
      {left}
      <Button handleClick={handleLeftClick} text="Left" />
      <Button handleClick={handleRightClick} text="Right" />
      {right}
      <History allClicks={allClicks}/>
      <p>Total: {total}</p>
    </div>
  )
}

export default App
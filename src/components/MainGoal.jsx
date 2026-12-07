// Componente MainGoal
export default function MainGoal(props) {
  //variavel que no futura vira de uma API


  return (
    <>
      <p id='center'>{props.objetivo}</p>
      <div className='ticks'></div>
    </>
  )
}
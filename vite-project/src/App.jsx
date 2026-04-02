
import './App.css'
import ToDo from './assets/Todo'

function App() {

  const time = 50;
  
  return (
    <>
      
          <h1>Get started</h1>
          <ToDo task='Learn React' isDone={true} time={time}></ToDo>
          <ToDo task='Revise JS' isDone={false}></ToDo>
          <ToDo task='Take shower' isDone={true} time='100'></ToDo>

          {/* <Student name='Dibbo' dept='Science'></Student>

          <Sports></Sports>
          <Person></Person>
          <Developer name='Mojumder' tech='JS'></Developer>
          <Developer name='Rajon' tech='
          python'></Developer>
          <Developer name='Shabana' tech='Java'></Developer>
          <Player name='Tamim' run='6000'></Player>
          <Player name='Mushi' run='5000'></Player>
          <Salami event='Rojar Eid' amount='500'></Salami>
          <Salami event='Graduation' amount='0'></Salami> */}
          
    </>
  )
}

function Salami ({event,amount}){
  return (
    <div className='student'>
      <p>Salami for: {event}</p>
      <p>Amount: {amount}</p>
    </div>
  )
}

// const {name,run} = {name:'tamim',run:'6000'}

function Player ({name,run}){
  // console.log(props)
  return (
    <div className='student'>
      <h3>Name: {name}</h3>
      <p>Runs: {run}</p>
    </div>
  )
}

function Developer (props){
  console.log(props)
  return(
    <div style={{
      border:'2px solid yellow',
      borderRadius:'20px'
    }}>
      <h3>Developer:{props.name}</h3>
      <p>Technology:{props.tech}</p>
      </div>
  )
}

function Person () {
  const age = 17;
  const name = "Dibbo"
  const personStyle = {
    color:'red',
    textAlign:'center'
  }
  return (
    <p style={personStyle}>I am a person: {name} {age}</p>
  )
}
function Sports () {
  const list = '6 pich';
  return (
    <div>
      <h3>Cricket</h3>
      <p>playing and losing</p>
      <ul>
        <li>kola {list}</li>
        <li>komola {list}</li>
      </ul>
    </div>
  )
}

function Student (props){
  return (
    <div className='student'>
      <h3>Name:{props.name}</h3>
      <p>Dept:{props.dept}</p>
    </div>
  )
}



export default App

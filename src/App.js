import React from 'react'
import './App.css'

function App() {
  const [value, setValue] = React.useState('')

  return (
    <div className="Container">
      <div className="Calculator">
        <form action="">
          <div className="display">
            <input 
              type="text" 
              value={value} 
              onChange={(e) => setValue(e.target.value)} 
              readOnly 
            />
          </div>
          <div className="btn-row">
            <input className="btn btn-sage" type="button" value="AC" onClick={() => setValue('')} />
            <input className="btn btn-sage" type="button" value="DEL" onClick={() => setValue(value.slice(0, -1))} />
            <input className="btn btn-op" type="button" value="." onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn btn-op" type="button" value="/" onClick={(e) => setValue(value + e.target.value)} /> 
          </div>
          <div className="btn-row">
            <input className="btn" type="button" value="7" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn" type="button" value="8" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn" type="button" value="9" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn btn-op" type="button" value="*" onClick={(e) => setValue(value + e.target.value)} /> 
          </div>
          <div className="btn-row">
            <input className="btn" type="button" value="4" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn" type="button" value="5" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn" type="button" value="6" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn btn-op" type="button" value="+" onClick={(e) => setValue(value + e.target.value)} /> 
          </div>
          <div className="btn-row">
            <input className="btn" type="button" value="1" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn" type="button" value="2" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn" type="button" value="3" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn btn-op" type="button" value="-" onClick={(e) => setValue(value + e.target.value)} /> 
          </div>
          <div className="btn-row">
            <input className="btn btn-wide" type="button" value="00" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn" type="button" value="0" onClick={(e) => setValue(value + e.target.value)} />
            <input className="btn btn-equals" type="button" value="=" onClick={() => {
              try {
                setValue(String(eval(value) ?? ''));
              } catch {
                setValue('Error');
              }
            }} /> 
          </div>
        </form>
      </div> 
    </div>
  )
}

export default App
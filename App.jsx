import React from "react"
class Multiplicator extends React.Component{
  constructor(props){
    super(props)
    this.state = {
      Result:0
    }
    this.op1Ref = React.createRef()
    this.op2Ref = React.createRef()
    this.resultRef = React.createRef()
  }
  mySubmit = () => {
    const op1 = this.op1Ref.current.value
    const op2 = this.op2Ref.current.value
    this.resultRef.current.innerHTML = `Result: ${op1 * op2}`
  }
  render(){
    return(
      <form >
        <div className="container">
        <h1>Addition</h1>
        <div className="form-group">
          <label>Enter digit 2</label>
          <input type="number" id="num1" placeholder="enter digit 2" ref={this.op1Ref} />
        </div>

        <div className="form-group">
          <label>Enter digit 1</label>
          <input type="number" id="num2" placeholder="enter digit 1" ref={this.op2Ref} />
        </div>

         <div>
          <p ref={this.resultRef}></p>
          </div>    <br />
          
          <div>
            <button className="btn" onClick={() => this.mySubmit()}>Subtract </button>
          </div>
        </div>
      </form>
    )
  }
}

export default Multiplicator
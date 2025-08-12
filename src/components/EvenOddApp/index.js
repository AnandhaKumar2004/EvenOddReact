import {Component} from 'react'
import './index.css'

class EvenOddApp extends Component {
  constructor() {
    super()
    this.state = {
      count: 0,
    }
  }

  onIncrement = () => {
    const randomNum = Math.floor(Math.random() * 101)
    this.setState(prevState => ({count: prevState.count + randomNum}))
  }

  render() {
    const {count} = this.state
    const evenOrOdd = count % 2 === 0 ? 'Even' : 'Odd'

    return (
      <div className="bg-container">
        <div className="container">
          <h1>Count {count}</h1>
          <p>Count is {evenOrOdd}</p>
          <button className="inc-Btn" type="button" onClick={this.onIncrement}>
            Increment
          </button>
          <p>Increase By Random Number Between 0 to 100</p>
        </div>
      </div>
    )
  }
}

export default EvenOddApp

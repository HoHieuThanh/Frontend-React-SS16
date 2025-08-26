import { Component } from 'react'
interface  StateType {
  count: number
}

export default class ClickCounter extends Component <object, StateType>{
  constructor(props: object) {
    super(props)
    this.state = {
      count: 0
    }
  }
  handleChange = () => {
    this.setState({
      count: this.state.count + 1
    })
  }
  render() {
    return (
      <>
      <p>{this.state.count}</p>
      <button onClick={this.handleChange}>Click me</button>
      </>
    )
  }
}

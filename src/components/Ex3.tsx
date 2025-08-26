import { Component } from 'react'
import './Ex3.css'

export default class Ex3 extends Component {
  render() {
    return (
      <div>
        <button style={{ backgroundColor: 'dodgerblue', color: 'white' }}>Primary</button>
        <button style={{ backgroundColor: 'gray', color: 'white' }}>Secondary</button>
        <button style={{ backgroundColor: 'green', color: 'white' }}>Success</button>
        <button style={{ backgroundColor: 'yellow', color: 'black' }}>Warning</button>
        <button style={{ backgroundColor: 'red', color: 'white' }}>Danger</button>
        <button style={{ backgroundColor: 'lightblue', color: 'black' }}>Info</button>
        <button style={{ backgroundColor: 'white', color: 'black' }}>Light</button>
        <button style={{ backgroundColor: 'black', color: 'white' }}>Dark</button>
        <a href="">Link</a>
      </div>
    )
  }
}

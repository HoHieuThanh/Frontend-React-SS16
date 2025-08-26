import { Component, type ChangeEvent, type FormEvent } from 'react'

type User = {
  name: string,
  email: string,
  age: number,
  error: string,
  submitted: boolean
}

export default class UserForm extends Component<object, User> {
  constructor(props: object) {
    super(props)
    this.state = {
      name: '',
      email: '',
      age: 0,
      error: '',
      submitted: false
    }
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    this.setState({
      ...this.state,
      [name]: name === 'age' ? Number(value) : value
    })
  }

  handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const { name, email, age } = this.state

    this.setState({ error: '' })

    if (!name || !email || age === 0) {
      this.setState({ error: 'Các ô nhập không được để trống', submitted: false })
      return
    }

    if (!email.includes('@')) {
      this.setState({ error: 'Email không hợp lệ', submitted: false })
      return
    }

    if (age < 0) {
      this.setState({ error: 'Tuổi không được âm', submitted: false })
      return
    }

    this.setState({ submitted: true })
  }

  handleReset = () => {
    this.setState({
      name: '',
      email: '',
      age: 0,
      error: '',
      submitted: false
    })
  }

  render() {
    return (
      <div>
        <h2>Form Người dùng</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Tên: </label>
            <input
              type="text"
              name="name"
              value={this.state.name}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Email: </label>
            <input
              type="text"
              name="email"
              value={this.state.email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Tuổi: </label>
            <input
              type="number"
              name="age"
              value={this.state.age}
              onChange={this.handleChange}
            />
          </div>

          {this.state.error && <p style={{ color: 'red' }}>{this.state.error}</p>}

          <button type="submit">Gửi</button>
          <button type="button" onClick={this.handleReset}>
            Xóa tất cả
          </button>
        </form>

        {this.state.submitted && !this.state.error && (
          <div style={{ marginTop: '15px', border: '1px solid #ccc', padding: '10px' }}>
            <h3>Thông tin đã nhập:</h3>
            <p>Tên: {this.state.name}</p>
            <p>Email: {this.state.email}</p>
            <p>Tuổi: {this.state.age}</p>
          </div>
        )}
      </div>
    )
  }
}

import  { Component } from 'react'
type StateType = {
    isLogin: boolean
}

export default class LoginStatus extends Component <object, StateType>{
    constructor(props: object) {
      super(props)
      this.state = {
        isLogin: false
      }
    }
    handleChangeStatus = () => {
        this.setState({
            isLogin: !this.state.isLogin
        })
    }
  render() {
    return (
        <>
        {this.state.isLogin 
        ? <div><h2>Xin chào, User!</h2>
                <button onClick={this.handleChangeStatus}>Đăng xuất</button>
            </div>
        : <div><h2>Vui lòng đăng nhập để tiếp tục</h2>
                <button onClick={this.handleChangeStatus}>Đăng nhập</button>
            </div>}
        </>
    )
  }
}

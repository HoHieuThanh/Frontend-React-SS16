import { Component } from 'react'

type Props = {
  cartCount: number
  toggleCart: () => void
}

export default class Navbar extends Component<Props> {
  render() {
    return (
      <div style={{ background: 'orange', padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <a style={{textDecoration: 'none', color: 'white'}} href="">Trang chủ</a>&#160;&#160;&#160;&#160;<a style={{textDecoration: 'none', color: 'white'}} href="">Danh sách sản phẩm</a>
        </div>
        <div style={{ cursor: 'pointer' }} onClick={this.props.toggleCart}>
          🛒 <span style={{ color: 'white', backgroundColor: 'red', padding: '1px 5px', borderRadius: '10px' }}>{this.props.cartCount}</span>
        </div>
      </div>
    )
  }
}

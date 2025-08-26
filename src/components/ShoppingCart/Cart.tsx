import { Component } from 'react'
import CartItem from './CartItem'

type CartItemType = {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

type Props = {
  cart: CartItemType[]
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, delta: number) => void
}

export default class Cart extends Component<Props> {
  render() {
    const total = this.props.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    return (
      <div style={{ position: 'absolute', right: '20px', top: '60px', background: '#000', color: '#fff', padding: '15px', borderRadius: '5px', width: '300px' }}>
        <h3>Cart</h3>
        {this.props.cart.map(item => (
          <CartItem key={item.id} item={item} removeFromCart={this.props.removeFromCart} updateQuantity={this.props.updateQuantity} />
        ))}
        <hr />
        <p><b>Tổng tiền: </b>{total.toLocaleString()} đ</p>
      </div>
    )
  }
}

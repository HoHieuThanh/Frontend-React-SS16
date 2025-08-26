import { Component } from 'react'

type CartItemType = {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

type Props = {
  item: CartItemType
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, delta: number) => void
}

export default class CartItem extends Component<Props> {
  render() {
    const { item } = this.props
    return (
      <div style={{display: 'flex', alignItems: 'center', marginBottom: '10px'}}>
        <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', marginRight: '10px', borderRadius: '50%' }} />
        <div style={{ flex: 1 }}>
          <p>{item.name}</p>
        </div>
        <button onClick={() => this.props.updateQuantity(item.id, 1)}>+</button>
        <span>{item.quantity}</span>
        <button onClick={() => this.props.updateQuantity(item.id, -1)}>-</button>
        <button onClick={() => this.props.removeFromCart(item.id)}>🗑</button>
      </div>
    )
  }
}

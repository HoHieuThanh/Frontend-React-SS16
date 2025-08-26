import { Component } from 'react'

type Product = {
  id: number
  name: string
  price: number
  image: string
}

type Props = {
  product: Product
  addToCart: (p: Product) => void
}

export default class ProductCard extends Component<Props> {
  render() {
    const { product } = this.props
    return (
      <div style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px', textAlign: 'center', boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px' }}>
        <img src={product.image} alt={product.name} style={{ width: '100px', height: '120px' }} />
        <h3>{product.name}</h3>
        <p>{product.price.toLocaleString()} đ</p>
        <button style={{border: 'none', backgroundColor: '#3b82f6', color: 'white', padding: '10px', borderRadius: '5px'}} onClick={() => this.props.addToCart(product)}>🛒 Thêm vào giỏ hàng</button>
      </div>
    )
  }
}

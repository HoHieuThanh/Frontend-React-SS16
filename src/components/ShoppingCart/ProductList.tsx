import { Component } from 'react'
import ProductCard from './ProductCard'

type Product = {
  id: number
  name: string
  price: number
  image: string
}

type Props = {
  products: Product[]
  addToCart: (p: Product) => void
}

export default class ProductList extends Component<Props> {
  render() {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', padding: '20px' }}>
        {this.props.products.map(product => (
          <ProductCard key={product.id} product={product} addToCart={this.props.addToCart} />
        ))}
      </div>
    )
  }
}

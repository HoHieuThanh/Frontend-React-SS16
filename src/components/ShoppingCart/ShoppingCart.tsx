// App.tsx
import { Component } from 'react'
import Navbar from './NavBar'
import ProductList from './ProductList'
import Cart from './Cart'

type Product = {
  id: number
  name: string
  price: number
  image: string
}

type CartItem = Product & { quantity: number }

type AppState = {
  products: Product[]
  cart: CartItem[]
  showCart: boolean
}

export default class ShoppingCart extends Component<object, AppState> {
  constructor(props: object) {
    super(props)
    this.state = {
      products: [
        { id: 1, name: 'Điện thoại Samsung Galaxy', price: 20000000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' },
        { id: 2, name: 'Điện thoại Iphone14 Promax', price: 20500000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' },
        { id: 3, name: 'Điện thoại Samsung Galaxy', price: 21000000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' },
        { id: 4, name: 'Điện thoại Iphone11 Promax', price: 21500000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' },
        { id: 5, name: 'Điện thoại Samsung Galaxy', price: 20000000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' },
        { id: 6, name: 'Điện thoại Iphone14 Promax', price: 20500000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' },
        { id: 7, name: 'Điện thoại Samsung Galaxy', price: 21000000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' },
        { id: 8, name: 'Điện thoại Iphone11 Promax', price: 21500000, image: 'https://cdn.tgdd.vn/Products/Images/42/341625/vivo-v60-5g-xam-thumb-600x600.jpg' }
      ],
      cart: [],
      showCart: false
    }
  }

  addToCart = (product: Product) => {
    const existing = this.state.cart.find(item => item.id === product.id)
    if (existing) {
      this.setState({
        cart: this.state.cart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      })
    } else {
      this.setState({ cart: [...this.state.cart, { ...product, quantity: 1 }] })
    }
  }

  removeFromCart = (id: number) => {
    this.setState({ cart: this.state.cart.filter(item => item.id !== id) })
  }

  updateQuantity = (id: number, delta: number) => {
    this.setState({
      cart: this.state.cart.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    })
  }

  toggleCart = () => {
    this.setState({ showCart: !this.state.showCart })
  }

  render() {
    return (
      <div>
        <Navbar cartCount={this.state.cart.length} toggleCart={this.toggleCart} />
        <ProductList products={this.state.products} addToCart={this.addToCart} />
        {this.state.showCart && (
          <Cart
            cart={this.state.cart}
            removeFromCart={this.removeFromCart}
            updateQuantity={this.updateQuantity}
          />
        )}
      </div>
    )
  }
}

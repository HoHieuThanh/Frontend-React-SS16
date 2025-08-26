import { Component } from 'react'

type ThemeState = {
  isDarkMode: boolean
}

export default class ThemeSwitcher extends Component<object, ThemeState> {
  constructor(props: object) {
    super(props)
    this.state = {
      isDarkMode: false
    }
  }

  toggleTheme = () => {
    this.setState({ isDarkMode: !this.state.isDarkMode })
  }

  render() {
    const { isDarkMode } = this.state

    const themeStyle: React.CSSProperties = {
      backgroundColor: isDarkMode ? '#222' : '#fff',
      color: isDarkMode ? '#fff' : '#000',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }

    return (
      <div style={themeStyle}>
        <button onClick={this.toggleTheme} style={{ marginBottom: '20px' }}>
          Chuyển theme
        </button>
        <h2>
          {isDarkMode ? '🌙 Chế độ Tối đang bật' : '☀️ Chế độ Sáng đang bật'}
        </h2>
      </div>
    )
  }
}

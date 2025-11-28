import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { Provider } from 'react-redux'
import reduxStore from './App/Store.js'
import { ThemeProvider } from '@emotion/react'
import themeStyle from './MUI_Components/Themes/Themes.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={reduxStore}>
      <BrowserRouter>
        <ThemeProvider theme={themeStyle}>
          <App></App>
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)

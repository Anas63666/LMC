import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/global.css'
import './index.css'

import { Provider } from 'react-redux'
import { store } from './config/redux/store/store.js'
import App from './App.jsx'

// Import utility for creating demo users (available in console)
import './utils/createAdminUser.js'




createRoot(document.getElementById('root')).render(
        <Provider store={store}>
                <App/>

                
        </Provider>
)
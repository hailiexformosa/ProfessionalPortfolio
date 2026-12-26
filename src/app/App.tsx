import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import ErrorBoundary from '../components/common/ErrorBoundary'
import { router } from './router'
import { store } from './store'
import './App.css'

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ErrorBoundary>
  )
}

export default App

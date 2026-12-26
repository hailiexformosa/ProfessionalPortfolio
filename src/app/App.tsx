import { RouterProvider } from 'react-router-dom'
import ErrorBoundary from '../components/common/ErrorBoundary'
import { router } from './router'
import './App.css'

function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
}

export default App

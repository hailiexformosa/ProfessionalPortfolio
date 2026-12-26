import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import ErrorBoundary from '../components/common/ErrorBoundary'
import ThemeSync from '../features/theme/ThemeSync'
import ProjectsLoader from '../features/projects/ProjectsLoader'
import { router } from './router'
import { store } from './store'
import './App.css'

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <ThemeSync />
        <ProjectsLoader />
        <RouterProvider router={router} />
      </Provider>
    </ErrorBoundary>
  )
}

export default App

import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined'
import ViewListOutlinedIcon from '@mui/icons-material/ViewListOutlined'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { setLayout } from './themeSlice'
import './LayoutToggle.css'

function LayoutToggle() {
  const dispatch = useAppDispatch()

  const layout = useAppSelector((state) => state.theme.layout)

  return (
    <div className="layout-toggle" role="group" aria-label="Project gallery layout">
      <button
        type="button"
        className={`layout-button ${layout === 'grid' ? 'is-active' : ''}`}
        aria-label="Grid view"
        aria-pressed={layout === 'grid'}
        title="Grid view"
        onClick={() => dispatch(setLayout('grid'))}
      >
        <GridViewOutlinedIcon aria-hidden="true" />
      </button>

      <button
        type="button"
        className={`layout-button ${layout === 'list' ? 'is-active' : ''}`}
        aria-label="List view"
        aria-pressed={layout === 'list'}
        title="List view"
        onClick={() => dispatch(setLayout('list'))}
      >
        <ViewListOutlinedIcon aria-hidden="true" />
      </button>
    </div>
  )
}

export default LayoutToggle

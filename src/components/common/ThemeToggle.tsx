import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { toggleTheme } from '../../features/theme/themeSlice'
import './ThemeToggle.css'

function ThemeToggle() {
  const dispatch = useAppDispatch()
  const mode = useAppSelector((state) => state.theme.mode)

  const label = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => dispatch(toggleTheme())}
    >
      {mode === 'dark' ? (
        <LightModeOutlinedIcon aria-hidden="true" />
      ) : (
        <DarkModeOutlinedIcon aria-hidden="true" />
      )}
    </button>
  )
}

export default ThemeToggle

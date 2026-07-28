import { useNavigate } from 'react-router-dom'

interface Props {
  title: string
  showBack?: boolean
  showHome?: boolean
  rightText?: string
  onRight?: () => void
}

export default function NavBar({ title, showBack, showHome, rightText, onRight }: Props) {
  const navigate = useNavigate()
  return (
    <div className="navbar">
      {showBack ? (
        <button className="nav-btn" onClick={() => navigate(-1)} aria-label="返回">
          ‹
        </button>
      ) : (
        <span style={{ width: 44 }} />
      )}
      <div className="nav-title">{title}</div>
      {rightText ? (
        <button className="nav-btn" style={{ fontSize: 15, width: 'auto', padding: '0 8px' }} onClick={onRight}>
          {rightText}
        </button>
      ) : showHome ? (
        <button className="nav-btn" onClick={() => navigate('/')} aria-label="首页">
          ⌂
        </button>
      ) : (
        <span style={{ width: 44 }} />
      )}
    </div>
  )
}

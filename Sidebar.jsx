import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const navItems = [
  { to: '/',           icon: '📊', label: 'Dashboard'       },
  { to: '/crops',      icon: '🌱', label: 'Crop Explorer'   },
  { to: '/calculator', icon: '🧮', label: 'Fertilizer Calc' },
  { to: '/plants',     icon: '🔬', label: 'Plant Database'  },
  { to: '/weather',    icon: '🌤', label: 'Weather'         },
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h1>🌾 FarmSense</h1>
        <p>Smart Advisory</p>
      </div>

      <nav className={styles.nav}>
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.icon}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.userSection}>
        <div className={styles.avatar}>RK</div>
        <div>
          <p className={styles.userName}>Ramesh Kumar</p>
          <span className={styles.userRole}>Farmer · Punjab</span>
        </div>
      </div>
    </aside>
  )
}

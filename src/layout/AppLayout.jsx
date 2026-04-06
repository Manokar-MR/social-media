import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import TrendsPanel from '../components/TrendsPanel'
import styles from './AppLayout.module.css'

export default function AppLayout() {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <main className={styles.main} id="main-content">
        <Outlet />
      </main>
      <TrendsPanel />
    </div>
  )
}

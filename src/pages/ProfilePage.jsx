import Avatar from '../components/Avatar'
import { currentUser } from '../data/mockData'
import styles from './Page.module.css'

export default function ProfilePage() {
  return (
    <div>
      <div className={styles.cover} aria-hidden="true" />
      <div className={styles.profileHead}>
        <div className={styles.profileTop}>
          <span className={styles.avatarRing}>
            <Avatar src={currentUser.avatar} alt="" size={96} />
          </span>
          <button type="button" className={styles.profileEdit}>
            Edit profile
          </button>
        </div>
        <h1 className={styles.profileName}>{currentUser.name}</h1>
        <p className={styles.profileHandle}>@{currentUser.handle}</p>
        <p className={styles.profileBio}>
          Product designer building calm software. Posts about UI craft, teams, and
          shipping useful things on the web.
        </p>
        <div className={styles.stats}>
          <span>
            <strong>128</strong> following
          </span>
          <span>
            <strong>4.2k</strong> followers
          </span>
        </div>
      </div>
    </div>
  )
}

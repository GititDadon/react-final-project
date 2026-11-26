/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 8: Navbar - shown on every screen.
import styles from './Navbar.module.css'

/**
 * @param {object} props
 * @param {(screen: string) => void} props.onNavigate - call it with the screen to show ("home" / "create")
 */
export default function Navbar({ onNavigate }) {
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>NEWS.</h1>
      <div className={styles.links}>
        <button onClick={()=>onNavigate('home')}>
          Home
        </button>
          <button onClick={()=>onNavigate('create')}>
          Create Story
        </button>

      </div>
    </nav>
  )
}

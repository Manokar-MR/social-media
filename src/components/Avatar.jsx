import styles from './Avatar.module.css'

export default function Avatar({ src, alt, size = 40 }) {
  return (
    <span className={styles.wrap} style={{ width: size, height: size }}>
      <img src={src} alt={alt} className={styles.img} width={size} height={size} />
    </span>
  )
}

import styles from './styles.module.css';


export function Logo() {
  return (
    <div className={styles.logo}>
      <a href="/">
        <img
          src="/logo.svg"
          alt="Logo do site"
        />
      </a>
    </div>  
  )
}
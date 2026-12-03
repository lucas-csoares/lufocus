import styles from './styles.module.css';


export function Footer() {
    // Uma outra opção seria const {cildren} = props; e depois usar {children} no return
  return <footer className={styles.footer}>
    <a href=''>Entenda como funciona a técnica pomodo</a>
    <a href=''>
      Chronos Pomodoro &copy; {new Date().getFullYear()} - Todos os direitos reservados
    </a>
  </footer>;
}
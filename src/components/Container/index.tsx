import styles from './styles.module.css';

type ContainerProps = {
    children: React.ReactNode; /* Tudo que o React aceita como children é do tipo React.ReactNode */
}

export function Container({ children }: ContainerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
          {children}
      </div>
    </div>
  );
}

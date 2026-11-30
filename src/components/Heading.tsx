import styles from './Heading.module.css';

type HeadingProps = {
  children: React.ReactNode; /* Tudo que o React aceita como children é do tipo React.ReactNode */
};

export function Heading({ children }: HeadingProps) {
    // Uma outra opção seria const {cildren} = props; e depois usar {children} no return
  return <h1 className={styles.heading}>{children}</h1>;
}
import type { ReactNode } from "react";

import styles from "./Demo.module.scss";

const Demo = ({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}) => (
  <figure className={styles.figure}>
    <div className={styles.canvas}>{children}</div>
    <figcaption className={styles.caption}>{caption}</figcaption>
  </figure>
);

export default Demo;

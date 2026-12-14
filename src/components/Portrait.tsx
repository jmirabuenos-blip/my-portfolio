import Image from "next/image";
import styles from "./Portrait.module.css";

export default function Portrait({ eager = false }: { eager?: boolean }) {
  return (
    <figure className={styles.portrait}>
      <Image
        src="/personal/jaymer.jpg"
        alt="Jaymer Mirabuenos in formal attire"
        fill
        sizes="(max-width: 900px) 320px, 420px"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
    </figure>
  );
}

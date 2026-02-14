import Image from "next/image";
import styles from "./page.module.css";
import Button from "./component/button";
import Card from "./component/card";
import AIIDEPlatform from "./main";

export default function Home() {
  return (
    <div className={styles.page}>
      <AIIDEPlatform />
    </div>
  );
}

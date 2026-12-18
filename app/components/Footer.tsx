import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.title}>ฐิติพงศ์</p>
      <address className={styles.info}>
        นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ
        <br />
        อีเมล: <a href="mailto:693190017@bncc.ac.th">693190017@bncc.ac.th</a>
      </address>
      <p className={styles.info}>© 2569 สงวนลิขสิทธิ์</p>
    </footer>
  );
}
export default function Footer() {
  return (
    <footer style={styles.footer}>
      © {new Date().getFullYear()} MovieHub | TMDB API
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "30px",
    padding: "15px",
    textAlign: "center",
    background: "#111",
    color: "gray"
  }
};

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Yusuf Mujahid. All rights reserved.</p>

      <div className="footer-links">
        <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:yusuf@example.com">Email</a>
      </div>
    </footer>
  );
}

export default Footer;
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <p>© {currentYear} Static React Blog. All rights reserved.</p>
        <p>Built with React, TypeScript, and Vite. No database required!</p>
      </div>
    </footer>
  );
};

export default Footer;
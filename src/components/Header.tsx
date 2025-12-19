const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container">
        <h1>Static React Blog</h1>
        <p className="subtitle">A blog application without a database</p>
        <p className="subtitle" style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
          Built with React, TypeScript, and Vite. No backend required!
        </p>
      </div>
    </header>
  );
};

export default Header;
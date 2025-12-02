import ThemeSwitcher from './ThemeSwitcher';

export default function Footer() {
  return (
    <footer className="text-center py-3 mt-4 border-top" style={{ backgroundColor: '#000', color: '#fff' }}>
      <div className="container">
        <div className="mb-2">
          <span>Theme: </span>
          <ThemeSwitcher />
        </div>
        <p>&copy; 2025 Manika Gupta. All rights reserved.</p>
      </div>
    </footer>
  );
}

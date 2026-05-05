import './Navbar.css';

export default function Navbar({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <nav className="navbar">
      <span className="navbar-title">{title}</span>
      <ul className="navbar-links">
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
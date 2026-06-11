import { profile } from '../data'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a className="brand" href="#inicio">
          <span className="brand__text">
            {profile.name}
            <small>{profile.role}</small>
          </span>
        </a>
        <p>C#/.NET • Java • React • SQL • Integrações • Automação</p>
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  )
}

import "./Header.css";

export const Header = () => {
  return (
    <div className="header-container">
      <div className="header-left">
        <div className="hamburger-icon">
          <div className="hamburger-line hamburger-line-short"></div>
          <div className="hamburger-line hamburger-line-long"></div>
        </div>
        <p className="explore-text">Explore</p>
      </div>
      <div className="header-title">ReadersAdda</div>
      <div className="join-adda">Join Adda</div>
    </div>
  )
}
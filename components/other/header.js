// Header.jsx

import MenuOverlay from "./modal_overlay"; // 별도 컴포넌트로 분리

function Header({ menuOpen, setMenuOpen }) {
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <header className="header" id="header">
        <div className="header__left">
          <h1 className="header__logo">ONDAPARTS</h1>
        </div>
        <div className="header__right">
          {menuOpen === true ? (
            <button className="nav-close" onClick={toggleMenu}>
              Close
            </button>
          ) : (
            <button className="header__menu-button" onClick={toggleMenu}>
              Menu
            </button>
          )}
        </div>
      </header>

      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export default Header;

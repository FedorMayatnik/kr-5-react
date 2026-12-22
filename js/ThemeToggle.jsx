const { useState, useEffect } = React;

function ThemeToggle() {
   const toggleTheme = () => {
    console.log("ОКак")
  };

  return (
    <button className="btn btn-primary rounded-circle" onClick={toggleTheme}>
      <img src="images/night.png" className="button-img" />
    </button>
  );
}

const place = document.getElementById('btn-night-shift-place');
ReactDOM.createRoot(place).render(<ThemeToggle />);
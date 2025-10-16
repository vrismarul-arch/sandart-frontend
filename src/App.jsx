import { BrowserRouter, useLocation } from "react-router-dom";
import AppRoutes from "./routes/routes";
import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS

function App() {
  const [loggedIn, setLoggedIn] = useState(null);

  // --- Check login token ---
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    setLoggedIn(!!token);
  }, []);

  // --- Initialize AOS ---
  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration
      easing: "ease-in-out",
      once: true, // animation happens only once
    });
  }, []);

  // --- GTM + Meta Pixel injected only once globally ---
  useEffect(() => {
    // ... your existing GTM and Facebook Pixel script injection ...
  }, []);

  // --- Track page views on route changes ---
  function PageViewTracker() {
    const location = useLocation();
    useEffect(() => {
      if (window.fbq) window.fbq("track", "PageView");
      if (window.dataLayer) window.dataLayer.push({ event: "pageview", page: location.pathname });
    }, [location]);
    return null;
  }

  if (loggedIn === null) return null;

  const handleLogin = () => setLoggedIn(true);
  const handleLogout = () => setLoggedIn(false);

  return (
    <BrowserRouter>
      <PageViewTracker />
      <AppRoutes loggedIn={loggedIn} onLogin={handleLogin} onLogout={handleLogout} />
    </BrowserRouter>
  );
}

export default App;

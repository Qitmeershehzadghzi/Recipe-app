import React, { useState, useEffect } from "react";
import Modal from "./Modal";
import InputForm from "./inputForm";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);

  // Check login status when app loads
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLogin(!!token); // true if token exists
  }, []);

  const handleLoginSuccess = () => {
    setIsLogin(true);
    setIsOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userEmail");
    setIsLogin(false);
  };

  return (
    <>
      <header style={styles.header}>
        <h2>Food Blog</h2>
        <ul style={styles.navList}>
          <li><NavLink to="/">Home</NavLink></li>
          <li onClick={() => !isLogin && setIsOpen(true)}>
            <NavLink to={isLogin ? "/myrecipe" : "/"}>My Recipe</NavLink>
          </li>
          <li onClick={() => !isLogin && setIsOpen(true)}>
            <NavLink to={isLogin ? "/favrecipe" : "/"}>Favourites</NavLink>
          </li>
          <li onClick={isLogin ? handleLogout : () => setIsOpen(true)} style={styles.loginBtn}>
            <p>{isLogin ? "Logout" : "Login"}</p>
          </li>
        </ul>
      </header>

      {isOpen && (
        <Modal onclose={() => setIsOpen(false)}>
          <InputForm onLoginSuccess={handleLoginSuccess} />
        </Modal>
      )}
    </>
  );
}

const styles = {
  header: {
    backgroundColor: "#ff6347",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#fff",
  },
  navList: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
    cursor: "pointer",
  },
  loginBtn: {
    fontWeight: "bold",
  },
};
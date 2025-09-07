// Login.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./login.module.css";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import GoogleIcon from "@mui/icons-material/Google";
import { useAuth } from "../../contexts/authContext";
import {
  doSignInWithEmailAndPassword,
  doSignInWithGoogle,
} from "../../firebase/auth";

const Login = () => {
  const navigate = useNavigate();
  const { userLoggedIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (userLoggedIn) {
      navigate("/dashboard");
    }
     else{
    navigate("/login");
  }
  }, [userLoggedIn, navigate]);
 

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (isSigningIn) return;

    setIsSigningIn(true);
    setErrorMessage("");
    try {
      await doSignInWithEmailAndPassword(email, password);
      navigate("/dashboard");
    } catch (err) {
      setErrorMessage(err.message);
      setIsSigningIn(false);
    }
  };

  const handleGoogleLogin = async (e) => {
    e.preventDefault();
    if (isSigningIn) return;

    setIsSigningIn(true);
    setErrorMessage("");
    try {
      await doSignInWithGoogle();
      navigate("/dashboard");
    } catch (err) {
      setErrorMessage(err.message);
      setIsSigningIn(false);
    }
  };

  return (
    <div className={styles.Login}>
      <div className={styles.loginCard}>
        <div className={styles.loginCardTitle}>
          <h1>Login</h1>
          <VpnKeyIcon />
        </div>

        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

        {/* Email & Password Login */}
        {/* <form onSubmit={handleEmailLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={isSigningIn}>
            {isSigningIn ? "Signing in..." : "Login"}
          </button>
        </form> */}

        {/* Google Login */}
        <div className={styles.googleBtn} onClick={handleGoogleLogin}>
          <GoogleIcon sx={{ fontSize: 20, color: "red" }} />
          Sign in with Google
        </div>
      </div>
    </div>
  );
};

export default Login;

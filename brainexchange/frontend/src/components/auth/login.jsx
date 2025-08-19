import React from "react";
import { useDispatch } from "react-redux";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebase";
import { login } from "../../feature/userSlice";
import logo from "/src/assets/ec7205f25c.gif";
import FloatingBubblesBackground from "/src/components/ui/FloatingBubblesBackground"; 

function Login() {
  const dispatch = useDispatch();

  const handleSubmit = async () => {
    await signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        console.log("User logged in:", user);

        // Dispatch user to Redux store
        dispatch(
          login({
            displayName: user.displayName,
            email: user.email,
            photo: user.photoURL,
            uid: user.uid,
          })
        );

        // Redirect to main Quora-like page
        window.location.href = "/quora";
      })
      .catch((error) => {
        console.log("Login error:", error);
      });
  };

  return (
    <div className="flex items-center justify-center h-screen w-screen box-border">
      <div className="fixed top-0 left-0 w-full h-full z-0">
        <FloatingBubblesBackground />
      </div>
      <div className="flex flex-col items-center z-10 mt-[-100px]">
        <img src={logo} alt="logo" className="w-52 object-contain mb-6" /> {/* Adds space below logo */}
        <button 
          onClick={handleSubmit} 
          className="px-4 py-2 bg-black text-white outline-none border-none rounded-sm tracking-wide font-mono cursor-pointer"
        >
          Login with Google
        </button>
      </div>
    </div>
  );
}

export default Login;

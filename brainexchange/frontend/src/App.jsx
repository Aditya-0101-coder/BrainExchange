import React, { useState, useEffect } from "react";
import Quora from "./components/Quora"
import { useDispatch, useSelector } from "react-redux";
import Login from "./components/auth/login";
import { login, selectUser } from "./feature/userSlice";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import FloatingBubblesBackground from "./components/ui/FloatingBubblesBackground"; // ⬅️ import here



function App() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const [filteredQuestions, setFilteredQuestions] = useState([]);


  useEffect(() => {
    onAuthStateChanged(auth, (authUser) => {
      if (authUser) {
        dispatch(
          login({
            userName: authUser.displayName,
            photo: authUser.photoURL,
            email: authUser.email,
            uid: authUser.uid,
          })
        );
        console.log("AuthUser", authUser);
      }
    });
  }, [dispatch]);

  return (
    
      <div>
  
        <Quora user={user} 
        setFilteredQuestions={setFilteredQuestions} filteredQuestions={filteredQuestions} />

        </div>
  )
}

export default App;


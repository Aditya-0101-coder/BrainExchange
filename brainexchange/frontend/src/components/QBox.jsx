import React from 'react';
import { useSelector } from "react-redux";
import { selectUser } from "../feature/userSlice";

const QBox = () => {
    const user = useSelector(selectUser);
    return (
        <div>
            {user ? (
                <h1 style={{
                    fontSize: '1.5em',
                    fontWeight: 'bold',
                    color: '#333',
                    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.1)'
                }}>
                    Welcome, <span style={{ color: 'white' }}>{user.userName}</span>!
                </h1>
            ) 
            : (
                <h1></h1>
            )
            }
        </div>
    );
};

export default QBox;

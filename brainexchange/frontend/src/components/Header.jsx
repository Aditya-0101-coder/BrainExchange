import React, { useState, useEffect } from "react";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import PeopleAltOutlined from "@mui/icons-material/PeopleAltOutlined";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Modal from "react-responsive-modal";
import { Avatar, Button, Input, Tooltip } from "@mui/material";
import logo from "../assets/ec7205f25c.gif";
import "react-responsive-modal/styles.css";
import axios from "axios";
import { auth, provider } from "../firebase";
import { signOut, signInWithPopup } from "firebase/auth";
import { logout, selectUser } from "../feature/userSlice";
import { useDispatch, useSelector } from "react-redux";
import Login from "./auth/login";


const Header = ({ setFilteredQuestions, QBoxContent, selectedCategory, setSelectedCategory }) => {
    const [inputUrl, setInputUrl] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [question, setQuestion] = useState("");
    const Close = <CloseIcon />;
    const dispatch = useDispatch();
    const user = useSelector(selectUser);
    const categories = ["History", "Business", "Psychology", "Music", "Science", "Health", "Technology"];
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [categoryError, setCategoryError] = useState(false);
    const [isLoginVisible, setIsLoginVisible] = useState(false); // State to toggle login visibility

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const res = await axios.get("http://localhost:3000/api/questions");
                const allQuestions = res.data;
                let filtered = allQuestions;

                // Apply search filter if search term exists
                if (search) {
                    filtered = filtered.filter((q) =>
                        q.questionName.toLowerCase().includes(search.toLowerCase())
                    );
                }

                // Apply category filter if not 'All'
                if (selectedCategory && selectedCategory !== 'All') {
                    filtered = filtered.filter((q) =>
                        q.category === selectedCategory
                    );
                }

                setFilteredQuestions(filtered);
            } catch (error) {
                console.error("Error fetching questions:", error);
            }
        };
        fetchQuestions();
    }, [search, selectedCategory, setFilteredQuestions]);

    const handleAuth = async () => {
        if (user) {
            // Logout if user is logged in
            if (window.confirm("Are you sure you want to logout?")) {
                signOut(auth)
                    .then(() => {
                        dispatch(logout());
                        console.log("Logged out");
                    })
                    .catch(() => {
                        console.log("Error in logout");
                    });
            }
        } else {
 // Toggle login visibility
 setIsLoginVisible(!isLoginVisible);

            // Redirect to login page
            // window.location.href = '/login';

             //Login if user is not logged in

            // await signInWithPopup(auth, provider)
            //     .then((result) => {
            //         console.log("Logged in:", result.user);
            //     })
            //     .catch((error) => {
            //         console.log("Error in login:", error);
            //     });
        }
    };
    const handleAskQuestion = () => {
        if (!user) {
            alert("You need to login to ask a question!");
            window.location.href = "/login";
            return;
        }
        setIsModalOpen(true);
    };
    const handleSubmit = async () => {
        if (question !== "" && selectedCategory !== "Public") {
            setCategoryError(false); // Clear any previous errors
            const config = {
                headers: {
                    "content-type": "application/json",
                },
            };
            const body = {
                questionName: question,
                questionUrl: inputUrl,
                user: user,
                category: selectedCategory // Add category to request
            };
            await axios
                .post("http://localhost:3000/api/questions", body, config)
                .then((res) => {
                    console.log(res.data);
                    alert(res.data.message);
                    window.location.href = "/";
                })
                .catch((e) => {
                    console.log(e);
                    alert("Error in adding Question");
                });
        } else {
            if (!selectedCategory || selectedCategory === "Public") {
                setCategoryError(true); // Show error if no valid category is selected
            }
        }
    };
    return (
        <header className="flex items-center sticky z-[1000] top-0 shadow-md justify-center p-4 bg-gradient-to-r from bg-purple-600">
            <div className="flex items-center justify-between w-full max-w-screen-xl">
                {/* Search Bar on the Left */}
                <div className="flex items-center">
                    <div className="flex items-center space-x-4">
                        <img src={logo} alt="QA" className="h-8 w-8 object-contain" />
                        <div className="relative">
                            <div className="flex items-center border-2 border-gray-200 p-2 rounded-full bg-white shadow-sm hover:shadow-md transition-shadow duration-200">
                                <SearchIcon className="text-gray-500" />
                                <input
                                    type="text"
                                    placeholder="Search questions..."
                                    className="bg-transparent outline-none border-none text-gray-800 ml-2 w-64 focus:w-72 transition-all duration-300"
                                    value={search}
                                    onChange={handleSearch}
                                />
                            </div>
                            {search && (
                                <div className="absolute top-12 left-0 w-full bg-white rounded-lg shadow-lg z-50 p-2">
                                    {/* Search suggestions would go here */}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {/* Welcome Message in the Middle */}
                <div className="flex-grow text-center font-bold text-xl">
                    {QBoxContent}
                </div>
                {/* Avatar and Add Question Button on the Right */}
                <div className="flex items-center space-x-4">
                    <Tooltip title={user ? "Logout" : "Login"} arrow>
                        <Avatar
                            src={user?.photo || ""}
                            className="cursor-pointer"
                            onClick={handleAuth}
                        />
                    </Tooltip>
                    
                    <Button
                        onClick={handleAskQuestion}
                        variant="contained"
                        sx={{
                            backgroundColor: 'rgb(17 24 39)', // Custom grey color
                            '&:hover': {
                                backgroundColor: 'rgb(55 65 81)', // Custom hover grey color
                            },
                        }}
                        className="text-white normal-case"
                    >
                        Add Question
                    </Button>

 {/* Render Login Component */}
 {isLoginVisible && (
                        <div className="absolute top-[80px] right-[20px] z-[1000] bg-white shadow-lg rounded-lg p-4">
                            <Login />
                        </div>
                    )}

                    {/* Modal for Adding Questions */}
                    <Modal
                        classNames={{
                            overlay: "h-auto",
                            modal: "bg-white p-6 rounded-lg shadow-xl w-full max-w-lg",
                            closeButton: "absolute top-2 right-2 text-gray-500 hover:text-gray-700",
                        }}
                        open={isModalOpen}
                        closeIcon={Close}
                        onClose={() => setIsModalOpen(false)}
                        closeOnEsc
                        center
                        closeOnOverlayClick={false}
                    >
                        {/* Modal Title */}
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <h5 className="text-gray-600 text-lg font-medium cursor-pointer mr-8 hover:text-red-600">
                                Add Question
                            </h5>
                            <h5 className="text-gray-600 text-lg font-medium cursor-pointer hover:text-red-600">
                                Share Link
                            </h5>
                        </div>
                        {/* Modal Info */}
                        <div className="flex items-center space-x-3 mt-6">
                            <Avatar src={user?.photo} />
                            {/* Dropdown Button */}
                            <div className="relative">
                                <div
                                    className="flex items-center bg-gray-200 text-gray-700 px-3 py-1 rounded-full cursor-pointer"
                                    onClick={() => setIsOpen(!isOpen)}
                                >
                                    <PeopleAltOutlined className="mr-1" />
                                    <p>{selectedCategory}</p>
                                    <ExpandMore className="ml-1" />
                                </div>
                                {/* Dropdown List */}
                                {isOpen && (
                                    <ul className="absolute left-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-50">
                                        {categories.map((category) => (
                                            <li
                                                key={category}
                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                                onClick={() => {
                                                    setSelectedCategory(category);
                                                    setIsOpen(false);
                                                }}
                                            >
                                                {category}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {/* Error Message for Missing Category */}
                                {categoryError && (
                                    <p className="text-red-500 text-sm mt-1">Please select a category</p>
                                )}
                            </div>
                        </div>
                        {/* Modal Field */}
                        <div className="mt-6 flex flex-col">
                            <Input
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder="Enter your question."
                                fullWidth
                                className="border-b border-gray-300 focus:outline-none py-2"
                            />
                            <div className="flex flex-col mt-3">
                                <Input
                                    value={inputUrl}
                                    onChange={(e) => setInputUrl(e.target.value)}
                                    placeholder="Optional: include a link"
                                    fullWidth
                                    className="border-b border-gray-300 focus:outline-none py-2"
                                />
                                {inputUrl !== "" && (
                                    <img
                                        src={inputUrl}
                                        alt="image"
                                        className="h-[40vh] object-contain mt-5"
                                    />
                                )}
                            </div>
                        </div>
                        {/* Modal Buttons */}
                        <div className="mt-6 flex justify-end space-x-3">
                            <button
                                className="px-5 py-2 rounded-full border border-gray-400 text-gray-600 hover:text-red-500 transition"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="px-5 py-2 rounded-full bg-black text-white font-semibold hover:bg-gray-200 hover:text-black transition"
                            >
                                Add Question
                            </button>
                        </div>
                    </Modal>
                </div>
            </div>
        </header>
    );
};

export default Header;

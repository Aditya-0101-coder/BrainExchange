import React, { useState } from "react";
import { Avatar } from "@mui/material";
import {
  ArrowDownwardOutlined,
  ArrowUpwardOutlined,
  MoreHorizOutlined,
} from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import Modal from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import ReactTimeAgo from "react-timeago";
import axios from "axios";
import ReactHtmlParser from "html-react-parser";
import { selectUser } from "../feature/userSlice";
import { useSelector } from "react-redux";

function LastSeen({ date }) {
  return (
    <div>
      <ReactTimeAgo date={date} locale="en-US" timeStyle="twitter" />
    </div>
  );
}

const Post = ({ post }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const Close = <CloseIcon />;
  const [answer, setAnswer] = useState("");
  const user = useSelector(selectUser);

  const handleOpenModal = () => {
    if (!user) {
      alert("You need to log in to answer!");
      window.location.href = "/login"; // Redirects to login page
      return;
    }
    setIsModalOpen(true);
  };

  const handleQuill = (value) => {
    setAnswer(value);
  };

  const handleSubmit = async () => {
    if (!user) {
      alert("You need to log in to answer!");
      window.location.href = "/login";
      return;
    }

    if (post?._id && answer.trim() !== "") {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const body = {
        answer: answer,
        questionId: post?._id,
        user: user,
      };

      try {
        const res = await axios.post(
          "http://localhost:3000/api/answers",
          body,
          config
        );
        console.log(res.data);
        alert("Answer added successfully");
        setIsModalOpen(false);
        window.location.reload(); // Reload the page after submission
      } catch (e) {
        console.error(e);
        alert("Error adding answer");
      }
    } else {
      alert("Answer cannot be empty!");
    }
  };

  return (
    <div className="flex flex-col p-4 bg-white mt-4 border border-gray-300 rounded-md max-w-2xl shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Post Info */}
      <div className="flex items-center space-x-2">
        <Avatar src={post?.user?.photo} />
        <h4 className="text-sm font-semibold cursor-pointer hover:underline">
          {post?.user?.userName}
        </h4>
        <small className="text-gray-500">
          <LastSeen date={post?.createdAt} />
        </small>
      </div>

      {/* Post Body */}
      <div className="mt-2 flex flex-col">
        <p className="font-bold cursor-pointer hover:text-blue-600 transition-colors duration-200">
          {post?.questionName}
        </p>
        {post.questionUrl && (
          <img
            src={post.questionUrl}
            alt="question"
            onError={(e) => (e.target.style.display = "none")} // Hide image if it fails to load
            className="rounded-lg mt-2"
          />
        )}
        <button
          onClick={handleOpenModal}
          className="mt-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors duration-200"
        >
          Answer
        </button>

        {/* Modal */}
        <Modal
          classNames={{
            overlay: "h-auto",
            modal: "bg-white p-6 rounded-lg shadow-xl w-full max-w-lg",
            closeButton:
              "absolute top-2 right-2 text-gray-500 hover:text-gray-700",
          }}
          open={isModalOpen}
          closeIcon={Close}
          onClose={() => {
            setIsModalOpen(false);
            setAnswer(""); // Reset answer field on modal close
          }}
          closeOnEsc
          center
          closeOnOverlayClick={false}
        >
          <div className="flex flex-col items-center mt-5">
            <h1 className="text-red-700 font-semibold mb-2 text-center">
              {post?.questionName}
            </h1>
            <p className="text-gray-500 text-sm text-center">
              Asked by{" "}
              <span className="text-black font-bold">
                {post?.user?.userName}
              </span>{" "}
              on <span>{new Date(post?.createdAt).toLocaleString()}</span>
            </p>
          </div>
          <div className="flex pt-5 w-full">
            <ReactQuill
              value={answer}
              onChange={handleQuill}
              className="w-full h-32"
              placeholder="Enter your answer"
            />
          </div>
          <div className="flex justify-between mt-10 w-full">
            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-2.5 border border-gray-400 text-gray-500 w-1/2 font-medium px-4 py-2 rounded-full cursor-pointer hover:text-red-600 hover:border-red-600 flex justify-center items-center"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!answer.trim()} // Disable button if the answer is empty
              className={`mt-2.5 border-none font-bold px-4 py-2 rounded-full cursor-pointer w-1/2 ${
                !answer.trim()
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              Add Answer
            </button>
          </div>
        </Modal>
      </div>

      {/* Post Footer */}
      <div className="flex items-center justify-between mt-4 text-gray-600">
        {/* Voting Section */}
        <div className="flex space-x-2 items-center">
          <ArrowUpwardOutlined
            role="button"
            aria-label="Upvote"
            className={`cursor-pointer hover:text-green-500 transition-colors duration-200`}
          />
          <ArrowDownwardOutlined
            role="button"
            aria-label="Downvote"
            className={`cursor-pointer hover:text-red-500 transition-colors duration-200`}
          />
        </div>

        {/* Options Section */}
        <MoreHorizOutlined className="cursor-pointer hover:text-gray-800" />
      </div>

      {/* Answer Section */}
      <p className="mt-3 text-gray-700 text-sm font-semibold">
        {post?.allAnswers?.length} Answer(s)
      </p>
      <div className="mt-2 border-t pt-2">
        <div className="flex flex-col space-y-4">
          {/* Reverse the order of answers */}
          {post?.allAnswers?.slice().reverse().map((_a) => (
            <div key={_a._id} className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg shadow-sm">
              <Avatar src={_a?.user?.photo} />
              <div>
                <p className="text-sm font-medium">{_a?.user?.userName}</p>
                <span className="text-xs text-gray-500">
                  <LastSeen date={_a?.createdAt} />
                </span>
                <div className="text-gray-800 text-sm mt-1">
                  {ReactHtmlParser(_a?.answer)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Post;

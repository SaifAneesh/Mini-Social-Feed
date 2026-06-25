import React from "react";
import axios from "axios";
import{useNavigate} from "react-router-dom"


const CreatePost = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    axios
      .post("http://localhost:3000/create-post", formData)
      .then((res) => {
       
       navigate("/feed");
        
      })
      .catch((err) => {
        console.error(err);
        alert("Error creating post. Please try again.");
      });
  };

  return (
    <div>
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="file"
          name="image"
          required
        />

        <br />
        <br />

        <input
          type="text"
          name="caption"
          placeholder="Enter caption"
          required
        />

        <br />
        <br />

        <button type="submit">
          Create Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
import { useState, useEffect } from "react";
import axios from "axios";
const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: "1",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=60",
      caption: "Beautiful Sunset",
    },
  ]);

 useEffect(() => {
  axios.get("http://localhost:3000/posts")
    .then((res) => {
      setPosts(res.data.posts);
      
    })
    
}, []);

  return (
    <section>
      <h2>Feed</h2>

      {posts.map((post) => (
        <div key={post._id}>
          <img src={post.image} alt={post.caption} width="300" />
          <p>{post.caption}</p>
        </div>
      ))}
    </section>
  );
};

export default Feed;
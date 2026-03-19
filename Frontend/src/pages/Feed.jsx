import React, { useState,useEffect } from "react";
import axios from "axios"

const Feed = () => {

  const [posts, setPosts] = useState([
    {
      _id: "1",
      image: "https://ik.imagekit.io/s0x19m9nn/image_2EHtEJAYT.jpg",
      caption: "Beautiful sunset at the beach",
    }
  ]);

  useEffect(()=>{
    axios.get("http://localhost:3000/posts")
    .then((response)=>{
    console.log(response.data)
    setPosts(setPost(response.data.posts))  
  })
  },[])


  return (
    <section className="feed-section">

      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post">
            <img src={post.image} alt="Post" className="post-image" />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>Feed</h1>
      )}

    </section>
  );
};

export default Feed;
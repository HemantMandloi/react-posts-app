import React from "react";


const PostCard = ({post,removePost}) =>{
    return(
        <div className="card">
            <button
            className="close-btn"
            onClick={() => removePost(post.id)}>
                X
            </button>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
        </div>
    );
};
export default PostCard;
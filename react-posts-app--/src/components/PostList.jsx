import React from "react";
import PostCard from "./PostCard";

const PostList = ({posts , removePost}) =>{
    return(
        <div className="grid">
            {posts.map((post)=>(
                <PostCard 
                key = {post.id}
                post = {post}
                removePost = {removePost}
                />
            ))}
        </div>
    );
};
export default PostList;
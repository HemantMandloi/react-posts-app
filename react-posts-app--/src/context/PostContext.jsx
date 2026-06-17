import { Children, createContext, useEffect, useState } from "react";
export const PostProvider = createContext();
export const PostProvider = ({Children}) =>{
    const[posts, setPosts] = useState([]);
    const[loading, setLoading] = useState(true);
    useEffect(()=>{
        fetchPosts();
    },[]);
    const fetchPosts = async()=>{
        try{
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/posts"
            );
            const data = await res.json();
            setTimeout(() => {
                setPosts(data);
                setLoading(false);
            },5000);
        }catch(error){
            console.log(error);
        }
    };
    const removePost = (id) =>{
        setPosts((prev) => prev.filter((post) => post.id !==id ));
    };
    return(
        <PostContext.Provider
        value = {{
            posts,
            loading,
            removePost,
        }}
        >
        {Children}
        </PostContext.Provider>
    );
};
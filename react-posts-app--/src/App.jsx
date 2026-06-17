import { useState, useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {PostContext} from "./context/PostContext"
import PostList from './components/PostList'
import panigation from './components/Pagination'

function App() {
    const{posts, loading, removePost} = UseContext(PostContext);
    const[currentPage,setCurrentPage] = useState(1);
    const cardsPerPage = 6;
    const startIndex = (currentPage - 1)* cardsPerPage;
    const currentPosts = posts.slice(
      startIndex,
      startIndex + cardsPerPage
       );

       const totalPages = Math.ceil(
        posts.length / cardsPerPage
       );

       if(loading){
        return(
          <div className='loader'>
            <h1>Loading...</h1>
          </div>
        );
       }
       return(
        <div className='container'>
          <h1>Posts Dashboard</h1>
          <PostList
          posts={currentPosts}
          removePost={removePost} />

          <panigation 
          totalPages = {totalPages}
          currentPage = {currentPage}
          setCurrentPage = {setCurrentPage}
          />
        </div>
       );
}

export default App

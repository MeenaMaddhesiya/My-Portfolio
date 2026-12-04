import React from 'react'
import { useEffect, useState } from 'react';

const FetchAPI = () => {
    console.log("this block ran")
    var [posts, setPosts]= useState([]);
    const url = "https://jsonplaceholder.typicode.com/posts";
    useEffect(()=>{
        fetch(url).then(response=>response.json()).then(data=>{setPosts(data)})

    },[]
    )
  return (
    <div>
        {posts.map(post=>{
            <p key={post.id}>{post.title}</p>
            })}
    </div>
  )
}

export default FetchAPI

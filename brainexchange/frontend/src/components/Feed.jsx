import React, { useEffect,useState } from 'react'
import QBox from './QBox'
import Post from './Post'
import axios from 'axios'

const Feed = () => {
  const [posts, setPosts] = useState([])
  useEffect(() => {
    axios.get('http://localhost:3000/api/questions').then((res) => {
      console.log(res.data.reverse());
      setPosts(res.data)
    }).catch((e) => {
      console.log(e)
    })
  }, [])
  return (
    <div className='flex flex-col flex:0.6'>
      <QBox />
      {
        posts.map((post, index) => (
          <Post key={index} post={post} />
        ))
      }
    </div>
  )
}

export default Feed

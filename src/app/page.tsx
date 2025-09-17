import React from 'react'
import Card from '../../components/Card'
import Counter from '../../components/Counter'
import GameList from '../../components/GameList'

async function getData(){
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
  const data = await res.json()
  return data
}

type Post = {
  userId: number,
  id: number,
  title: string,
  body: string
}

export default async function Home() {
  const posts: Post[] = await getData()
  const sortedPosts = posts.slice(0, 3)
  return (
    <div>
      <Card title='Repetitionsövning 1' desc='hej hej'/>

      <div className="flex gap-6 flex-wrap p-6">
        <Counter />
        <GameList />
      </div>

      {sortedPosts.map(post => (
        <div key={post.id}>
          <h1>{post.title}</h1>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  )
}

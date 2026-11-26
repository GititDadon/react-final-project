import styles from './NewsList.module.css'
import { useContext } from 'react'
import { NewsContext } from '../../context/NewsContext.js'
import NewsStory from '../NewsStory/NewsStory.jsx'

export default function NewsList({ onSelectStory }) {
  const { stories, loading } = useContext(NewsContext)

  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <div className={styles.list}>
      {stories.map(story => (
        <NewsStory
          key={story.id ?? story.url}
          author={story.author}
          title={story.title}
          urlToImage={story.urlToImage}
          onClick={() => onSelectStory(story)}
        />
      ))}
    </div>
  )
}
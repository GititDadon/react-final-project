
import styles from './StoryDetails.module.css'
import defaultImage from '../../assets/default-news.svg'
/**
 * @param {object} props
 * @param {{ title: string, author: string, description: string, content: string, urlToImage: string|null }} props.story
 */
export default function StoryDetails({ story }) {

  return (
    <div className={styles.card}>
      <img src={story.urlToImage || defaultImage} alt={story.title} />
      <h2>{story.title}</h2>
      <p>{story.description}</p>
      <article>{story.content}</article>
      <p>{story.author}</p>

    </div>
  )
}

import { useRef, useState, useContext } from 'react'
import { NewsContext } from '../../context/NewsContext.js'
import styles from './CreateStory.module.css'

export default function CreateStory() {
  const titleRef = useRef(null)
  const authorRef = useRef(null)
  const contentRef = useRef(null)
  const descriptionRef = useRef(null)
  const imageRef = useRef(null)

  const { addStory } = useContext(NewsContext)
  const [success, setSuccess] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    const title = titleRef.current.value
    const author = authorRef.current.value
    const description = descriptionRef.current.value
    const content = contentRef.current.value
    const imageFile = imageRef.current.files[0]

    const urlToImage = imageFile
      ? URL.createObjectURL(imageFile)
      : null

    const story = {
      id: crypto.randomUUID(),
      title,
      author,
      description,
      content,
      urlToImage
    }

    addStory(story)
    setSuccess(true)

    titleRef.current.value = ''
    authorRef.current.value = ''
    descriptionRef.current.value = ''
    contentRef.current.value = ''
    imageRef.current.value = ''

    titleRef.current.focus()
  }

  return (
    <div className={styles.container}>
      <h2>Create a new story</h2>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
      >
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          ref={titleRef}
          required
        />

        <label htmlFor="author">Author</label>
        <input
          id="author"
          type="text"
          ref={authorRef}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={3}
          ref={descriptionRef}
          required
        />

        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          rows={6}
          ref={contentRef}
          required
        />

        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="file"
          ref={imageRef}
          accept="image/*"
        />

        <button type="submit">Publish Story</button>

        {success && (
          <p className={styles.success}>
            Story created successfully!
          </p>
        )}
      </form>
    </div>
  )
}
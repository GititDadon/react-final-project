import { useState } from 'react'
import { NewsContext } from './NewsContext.js'
import useFetch from '../hooks/useFetch.js'
import { NEWS_URL } from '../config.js'
export default function NewsProvider({ children }) {
     const { data, loading } = useFetch(NEWS_URL)
     const [manualStories, setManualStories] = useState([])
     const addStory = (story) => {
    setManualStories(prev => [story, ...prev])}
      const stories = [
    ...manualStories,
    ...(data?.articles ?? [])
]
  return (
    <NewsContext.Provider
    value={{stories,loading,addStory}}>
    {children}
    </NewsContext.Provider>
    
  )
}

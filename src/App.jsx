import { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import NewsList from './components/NewsList/NewsList.jsx'
import StoryDetails from './components/StoryDetails/StoryDetails.jsx'
import CreateStory from './components/CreateStory/CreateStory.jsx'
import styles from './App.module.css'

function App() {
  const [screen, setScreen] = useState('home')
  const [selectedStory, setSelectedStory] = useState(null)

  const handleSelectedStory = (story) => {
    setSelectedStory(story)
    setScreen('details')
  }

  return (
    <div className={styles.app}>
      <Navbar onNavigate={setScreen} />

      <main className={styles.main}>
        {screen === 'home' && (
          <NewsList onSelectStory={handleSelectedStory} />
        )}

        {screen === 'details' && selectedStory && (
          <StoryDetails story={selectedStory} />
        )}

        {screen === 'create' && (
          <CreateStory />
        )}
      </main>
    </div>
  )
}

export default App
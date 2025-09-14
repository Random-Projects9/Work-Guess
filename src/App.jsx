import { useState } from 'react'
import './App.css'
import Header from './components/header/header'
import Status from './components/status/status'
import Langauge from './components/language/language'
import Input from './components/input/input'
import Keyboard from './components/keyboard/keyboard'

function App() {
  const [currentWord, setCurrentWord] = useState("REACT")
  const [guessedLetters, setGuessedLetters] = useState([])

  function addGuessedLetter(letter) {
    setGuessedLetters(prevLetters =>
      prevLetters.includes(letter) ?
        prevLetters :
        [...prevLetters, letter]
    )
  }

  return (
    <main>
      <Header />
      <Status />
      <Langauge />
      <Input word={currentWord} guessedLetters={guessedLetters}/>
      <Keyboard word={currentWord} guessedLetters={guessedLetters} handleInput={addGuessedLetter} />
      <button className='new-game'>New Game</button>
    </main>
  )
}

export default App

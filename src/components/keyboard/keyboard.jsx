import clsx from "clsx"
import "./Keyboard.css"

export default function Keyboard(props) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    const buttons = alphabet.split('').map(letter => {
        const isGuessed = props.guessedLetters.includes(letter.toUpperCase())
        const isCorrect = isGuessed && props.word.includes(letter.toUpperCase())
        const isWrong = isGuessed && !props.word.includes(letter.toUpperCase())
        const className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })

        return (
            <button
                key={letter}
                className={className}
                onClick={() => { props.handleInput(letter.toUpperCase()) }}
            >
                {letter.toUpperCase()}
            </button>
        )
    })

    return (
        <div className="keyboard-container">
            {buttons}
        </div>
    )
}
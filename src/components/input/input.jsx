import "./input.css"

export default function Input(props) {
    const words = props.word.split('').map((char, index) => {
        return (
            <span key={index} >
                {props.guessedLetters.includes(char.toUpperCase()) ? char.toUpperCase() : ""}
            </span>
        )
    })

    return (
        <div className="word-container">
            {words}
        </div>
    )
}
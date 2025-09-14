import "./language.css"
import * as languages from "../data/languages.js"
import Lang from "./lang.jsx"

export default function Langauge() {
    const languagesList = languages.languages.map(lang => <Lang key={lang.name} lang={lang}/>)
    
    return (
        <div className="language-container">
            {languagesList}
        </div>
    )
}
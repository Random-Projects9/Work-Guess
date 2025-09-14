import "./language.css"

export default function Lang(props) {
    return (
        <span className="language" style={{ "backgroundColor": `${props.lang.backgroundColor}`, "color": `${props.lang.color}` }}>
            {props.lang.name}
        </span>
    )
}
import { useContext } from "react"
import { SubjectContextComponent } from "./ContextData"

export default function SubjectComponent(props) {
    const subject = useContext(SubjectContextComponent)
    return (
        <div style={{ ...props.styleSubject, backgroundColor: "red" }}>
            <h1>Subject is : {SubjectContextComponent}</h1>
        </div>
    )
}
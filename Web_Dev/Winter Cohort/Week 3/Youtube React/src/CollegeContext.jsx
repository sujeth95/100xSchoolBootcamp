// Context API
import ClassContext from "./ClassContext";
function CollegeContext({styling}) {
    return (
        <div style={{ ...styling, backgroundColor: "orange" }}>
            <h1>College Component</h1>
            <ClassContext styleClass={styling}/>
        </div>
    )
}

export default CollegeContext;
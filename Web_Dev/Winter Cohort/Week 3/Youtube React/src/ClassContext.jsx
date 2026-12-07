// Context API
import StudentContextComponent from "./StudentContext";

function ClassContext({styleClass}) {
    
    return (
        <div style={{ ...styleClass, backgroundColor: "skyblue" }}>
            <h1>Class Component</h1>
            <StudentContextComponent styleStudent={styleClass}/>
        </div>
    )
}

export default ClassContext;
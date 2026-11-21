// -------HANDLING CHECKBOXES--------
import { useState } from 'react'

function Checkboxes() {
    const [skills, setSkills] = useState([])
    const handleSkills = (event) => {
        console.log(event.target.value, event.target.checked);
        if (event.target.checked) {
            setSkills([...skills, event.target.value]);
        } else {
            setSkills([...skills.filter((item) => item != event.target.value)])
            // Array ke andar array create ho jaega agar yaha spread operator nhi lagange too
        }
    }
    return (
        <div>
            <h3>Select Your Skills</h3>
            <input onChange={handleSkills} type="checkbox" id="php" value="php" />
            <label htmlFor="php">PHP</label>
            <br />
            <br />
            <input onChange={handleSkills} type="checkbox" id="js" value="js" />
            <label htmlFor="js">JS</label>
            <br />
            <br />
            <input onChange={handleSkills} type="checkbox" id="node" value="node" />
            <label htmlFor="node">Node</label>
            <br />
            <br />
            <input onChange={handleSkills} type="checkbox" id="java" value="java" />
            <label htmlFor="java">Java</label>

            <h1>{skills.toString()}</h1>
        </div>
    )
}

export default Checkboxes;
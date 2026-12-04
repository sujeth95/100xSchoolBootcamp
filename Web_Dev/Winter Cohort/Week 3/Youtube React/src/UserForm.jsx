// --useId Hook--
import { useId } from "react";

export function UserForm() {
    const name = useId();
    const password = useId();
    const terms = useId();
    const skills = useId();

    return (
        <div style={{border: "2px solid red", width: "500px", margin: "5px", padding: "10px", borderRadius: "5px"}}>
            <form action="">
                <label htmlFor={name}>Enter user name</label>
                <br />
                <input id={name} type="text" placeholder="Enter name" />
                <br />
                <label htmlFor={password} >Enter your password</label>
                <br />
                <input id={password} type="password" placeholder="Enter you password" />
                <br />
                <label htmlFor={skills}>Enter your skills</label>
                <br />
                <input id={skills} type="text" placeholder="Enter your skills" />
                <br />
                <input style={{marginRight: "5px", marginTop: "15px"}} id={terms} type="checkbox" placeholder="Enter the terms"/>
                <label htmlFor={terms}>Terms & Conditions</label>
                <br />
            </form>
        </div>
    )
}

export default UserForm;
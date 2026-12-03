// Pass Function in Component as Props.........
export function UserPassFunction(props) {

    // FIRST PART OF THE TOPIC IN THE VIDEO
    // const displayName = (name) => {
    //     alert(name);
    // }

    // return (
    //     <div>
    //         <button onClick={() => displayName("Sujeet")}>Display Name</button>
    //     </div>
    // )

    // SECOND PART OF THE TOPIC COVERED IN THE VIDEO

    return (
        <div>
            {/* NOTE: if we directly pass name as props.displayName(name), it will be a function call */}
            <button onClick={() => props.displayName(props.name)}>Display Name</button>
            <button onClick={() => props.getUser()}>Get User</button>
        </div>
    )
}

export default UserPassFunction;
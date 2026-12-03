export const UserForwarRef = (props) => {
    return (
        <div>
            <input type="text" placeholder="Enter username" ref={props.ref} />
        </div>
    )
}

export default UserForwarRef;
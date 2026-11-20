function ToDo() {

    function callFun() {
        alert("function called")
    }
    
    return (
        <div>
            <h1>Sujeet Oraon Todos</h1>
            <img src="https://t4.ftcdn.net/jpg/02/23/98/71/360_F_223987142_qIwu0QqtUMbdmi0jF4xSkOSOr2RykPyQ.jpg"
                alt="Sujeet Oraon"
                class="photo"
            />
            <ul>
                <li>Invert new traffic</li>
                <li>Rehearse a movie scene</li>
                <li>Improve the spectrum technology</li>
            </ul>
            <button onClick={callFun}>Click Me</button>
        </div>
    )
}

export default ToDo;
import { useEffect } from "react";

const Counter = (props) => {

    // -------HANDLE SIDE EFFECT WITH USEEFFECT---------
    // const handleCounter = () => {
    //     console.log("handleCounter called");
    // }

    // const handleData = () => {
    //     console.log("handleData called");
    // }

    // useEffect(() => {
    //     handleCounter();
    // }, [])

    // useEffect(() => {
    //     handleData();
    // }, [props.data])

    // --------------COMPONENT LIFE CYCLE IN REACT---------------

    // mount component
    useEffect(() => {
        console.log("mounting phase only");
    }, [])

    // update component
    useEffect(() => {
        console.log("updating phase only")
    }, [props.count])

    // unmount component
    useEffect(() => {
        return () => {
            console.log("Unmount phase only")
        }
    }, [])

    return (
        <div>
            <h1>Counter Value {props.count}</h1>
            <h1>Data Value {props.data}</h1>
        </div>
    )
}

export default Counter;
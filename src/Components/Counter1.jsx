const Counter1 = () => {

    let value = 5;

    return (
        <>
            <p>Counter Component without hooks</p>

           {value}
            <button onClick={() => {
                value = value + 1;
                console.log(value);
            }
        }
        >+</button>
        </>
    )
}

export default Counter1
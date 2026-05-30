export const Counter = () => {
    let count=0;
    const handleIncrement =() => {
        count=count+1;
    }
     const handleDecrement =() => {
        count=count-1;
    }
    return (
        <div>
            <h2>count</h2>
            <button> increment</button>
            <button> decrement</button>
        </div>
    );
};
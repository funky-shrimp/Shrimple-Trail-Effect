export default function MyButton() {
    function handleClick() {
        const ctx = document.querySelector("canvas")?.getContext("2d");

        ctx?.clearRect(0,0,500,500)
        
    }
    
    
    return (
        <button onClick={handleClick}>erase</button>
    );
}
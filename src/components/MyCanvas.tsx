import type { MouseEvent } from "react";

export default function MyCanvas() {
    function handleClick(event: React.MouseEvent<HTMLCanvasElement, MouseEvent>) {
        console.log(`Mouse clicked at: (${event.clientX}, ${event.clientY})`);

        const ctx = document.querySelector("canvas")?.getContext("2d");
        if(!ctx) return;
        ctx.fillStyle = "orange";
        ctx.fillRect(event.clientX,event.clientY,20,20);

    }
    
    function mouseMove(event: React.MouseEvent<HTMLCanvasElement,MouseEvent>){
        const ctx = document.querySelector("canvas")?.getContext("2d");

        ctx?.strokeRect(event.clientX,event.clientY,10,10)
    }
    
    return (
        <canvas onClick={handleClick} onMouseMove={mouseMove} id="myCanvas" width="500" height="500"></canvas>
    );
}
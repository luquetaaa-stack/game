const Ball = document.getElementById("ball")
const playerA = document.getElementById("playerA")
const playerB = document.getElementById("playerB")

//Eixos X do jogador e do bot
let playerAX = playerA.offsetLeft;
let playerBX = playerB.offsetLeft;
//Eixos Y do jogador e do bot
let playerAY= playerA.offsetTop;
let playerBY = playerB.offsetTop;

document.addEventListener("keydown", event =>{
    if(event.key === "w") playerBY -= 10;
    if(event.key === "s") playerBY += 10;

    if(event.key === "ArrowUp") playerAY -= 10;
    if(event.key === "ArrowDown") playerAY += 10;

    playerA.style.top = playerAY + 'px';
    playerB.style.top = playerBY + 'px';

    playerA.style.left = playerAX + 'px';
    playerB.style.left = playerBX + 'px';
}) 

function verificarColisao(A, B) {
    let rect1 = A.getBoundingClientRect();
    let rect2 = B.getBoundingClientRect();

    return !(rect1.right < rect2.left || 
             rect1.left > rect2.right || 
             rect1.bottom < rect2.top || 
             rect1.top > rect2.bottom);
    }
setInterval(() => {
    if(verificarColisao(playerA, Ball)){
        Ball.classList.remove("left")
        Ball.classList.add("right")
    }
    else if(verificarColisao(playerB, Ball)){
        Ball.classList.remove("right")
        Ball.classList.add("left")
    }
}, 10);
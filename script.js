//const board = [ [2, 7, 6],
//                [9, 5, 1],
//                [4, 3, 8]];

let x = [];
let o = [];
let vez = 0;


// Cada quadrado tem um número determinado pela variável
// board
function escolhaQuadrado(num) {
    vez++;
    const square = document.getElementById(`${num}`)
    if (vez % 2 == '0') {
        x.push(parseInt(num))
        if (ganhador(x)) {
            square.textContent = "X";
            document.title = 'X Ganhou!';
        }
        else {
            square.textContent = "X";
        }
    }
    else {
        o.push(parseInt(num))
        if (ganhador(o)) {
            square.textContent = "O";
            document.title = 'O Ganhou!';
        }
        else {
            square.textContent = "O";
        }
    }
}


// Determina ganhador a partir da soma dos números em um array
// caso seja igual à 15, o jogador fez uma linha e deverá ganhar.
function ganhador(nums) {
    nums.sort((a, b) => a - b);
    for (let i = 0; i < (nums.length - 2); i++) {
        let esquerda = i + 1;
        let direita = nums.length - 1;
        while (esquerda < direita) {
            const soma = nums[i] + nums[esquerda] + nums[direita];
        if (soma == 15) {
            return true;
        }
        else if (soma < 15) {
            esquerda++;
        }
        else {
            direita--;
        }
        }
    }
    return false;
}
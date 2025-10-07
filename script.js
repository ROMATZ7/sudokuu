/* === Datos del puzzle (tu captura) ===
   0 = casilla vacía
*/
const PUZZLE = [
  [5,3,0,0,7,0,0,0,0],
  [6,0,0,1,9,5,0,0,0],
  [0,9,8,0,0,0,0,6,0],

  [8,0,0,0,6,0,0,0,3],
  [4,0,0,8,0,3,0,0,1],
  [7,0,0,0,2,0,0,0,6],

  [0,6,0,0,0,0,2,8,0],
  [0,0,0,4,1,9,0,0,5],
  [0,0,0,0,8,0,0,7,9],
];

/* Solución de tu imagen */
const SOL = [
  [5,3,4,6,7,8,9,1,2],
  [6,7,2,1,9,5,3,4,8],
  [1,9,8,3,4,2,5,6,7],

  [8,5,9,7,6,1,4,2,3],
  [4,2,6,8,5,3,7,9,1],
  [7,1,3,9,2,4,8,5,6],

  [9,6,1,5,3,7,2,8,4],
  [2,8,7,4,1,9,6,3,5],
  [3,4,5,2,8,6,1,7,9],
];

const grid = document.getElementById('grid');
const btnPista = document.getElementById('btn-pista');
const btnVerificar = document.getElementById('btn-verificar');
const btnReiniciar = document.getElementById('btn-reiniciar');
const message = document.getElementById('message');

let pistas = 3;
btnPista.textContent = `Pista (${pistas})`;

function buildGrid(){
  grid.innerHTML = '';
  for(let r=0;r<9;r++){
    for(let c=0;c<9;c++){
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.r = r+1; // para bordes 3x3
      cell.dataset.c = c+1;

      const input = document.createElement('input');
      input.type = 'text';
      input.inputMode = 'numeric';
      input.autocomplete = 'off';
      input.maxLength = 1;

      const v = PUZZLE[r][c];
      if(v !== 0){
        input.value = String(v);
        input.disabled = true;
        input.classList.add('initial');
      }else{
        input.classList.add('user-entry');

        // validar entrada (solo 1-9)
        input.addEventListener('input', (e)=>{
          const ch = e.target.value.replace(/\D/g,'');
          e.target.value = ch && ch !== '0' ? ch[0] : '';
          // quitar marcas de verificación al escribir
          cell.classList.remove('error','ok');
        });
      }

      cell.appendChild(input);
      grid.appendChild(cell);
    }
  }
}

function getEmptyCells(){
  const cells = [];
  [...grid.children].forEach((cell, i)=>{
    const r = Math.floor(i/9), c = i%9;
    const input = cell.querySelector('input');
    if(!input.disabled && input.value === '') cells.push({r,c,cell,input});
  });
  return cells;
}

function useHint(){
  if(pistas<=0) return;
  const empties = getEmptyCells();
  if(empties.length===0) return;

  const pick = empties[Math.floor(Math.random()*empties.length)];
  const correct = SOL[pick.r][pick.c];
  pick.input.value = String(correct);
  // dejarlo como user-entry (verde) para distinguir que no era fijo
  pick.input.classList.add('user-entry');
  pick.input.disabled = true; // bloquear esa casilla ya revelada

  pistas--;
  btnPista.textContent = `Pista (${pistas})`;
  if(pistas===0) btnPista.disabled = true;
}

function verify(){
  // limpiar marcas
  [...grid.children].forEach(c=>c.classList.remove('error','ok'));

  let allFilled = true;
  let allCorrect = true;

  [...grid.children].forEach((cell,i)=>{
    const r = Math.floor(i/9), c = i%9;
    const input = cell.querySelector('input');
    const val = input.value ? Number(input.value) : 0;

    if(val===0) { allFilled = false; allCorrect = false; return; }

    if(val === SOL[r][c]){
      cell.classList.add('ok');
    }else{
      cell.classList.add('error');
      allCorrect = false;
    }
  });

  if(allCorrect && allFilled){
    message.classList.remove('hidden');
    message.textContent = '🎉 La palabra secreta es "tu"';
    // bloquear todo al ganar
    [...grid.querySelectorAll('input')].forEach(i=>i.disabled = true);
  }else if(!allFilled){
    message.classList.remove('hidden');
    message.textContent = 'Aún hay casillas vacías.';
  }else{
    message.classList.remove('hidden');
    message.textContent = 'Hay errores marcados en rojo. Revisa esas casillas.';
  }
}

function reset(){
  pistas = 3;
  btnPista.disabled = false;
  btnPista.textContent = `Pista (${pistas})`;
  message.classList.add('hidden');
  message.textContent = '';
  buildGrid();
}

btnPista.addEventListener('click', useHint);
btnVerificar.addEventListener('click', verify);
btnReiniciar.addEventListener('click', reset);

buildGrid();
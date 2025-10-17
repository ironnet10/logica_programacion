const num1= parseInt(prompt("Hola!, ingresarás 3 numeros, pero primero empieza ingresando tu primer número (el que sea):"));
const num2= parseInt(prompt("ahora ingresa tu segundo numero: "));
const num3= parseInt(prompt("finalmente ingresa tu ultimo numero: "));

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
  alert("Por favor, ingresa solo valores numéricos.");
} else{
  const resultado = document.getElementById("resultados");
  const otros = document.getElementById("otros");

if (num1 === num2 && num2 === num3) {
    resultado.innerText = "Los tres números son iguales: " + num1;
    otros.innerText = "";
  } 

  else if (num1 === num2) {
    if (num3 > num1) {
      resultado.innerText = `De menor a mayor: ${num1}, ${num2}, ${num3}`;
      otros.innerText = `De mayor a menor: ${num3}, ${num2}, ${num1}`;
    } else {
      resultado.innerText = `De menor a mayor: ${num3}, ${num1}, ${num2}`;
      otros.innerText = `De mayor a menor: ${num2}, ${num1}, ${num3}`;
    }
  } else if (num1 === num3) {
    if (num2 > num1) {
      resultado.innerText = `De menor a mayor: ${num1}, ${num3}, ${num2}`;
      otros.innerText = `De mayor a menor: ${num2}, ${num3}, ${num1}`;
    } else {
      resultado.innerText = `De menor a mayor: ${num2}, ${num1}, ${num3}`;
      otros.innerText = `De mayor a menor: ${num3}, ${num1}, ${num2}`;
    }
  } else if (num2 === num3) {
    if (num1 > num2) {
      resultado.innerText = `De menor a mayor: ${num2}, ${num3}, ${num1}`;
      otros.innerText = `De mayor a menor: ${num1}, ${num3}, ${num2}`;
    } else {
      resultado.innerText = `De menor a mayor: ${num1}, ${num2}, ${num3}`;
      otros.innerText = `De mayor a menor: ${num3}, ${num2}, ${num1}`;
    }
  } 
if (num1<num2 && num2<num3 ){
    document.getElementById("resultados").innerText= `tus numeros ordenados de menor a mayor son: ${num1},${num2},${num3} `;
    document.getElementById("otros").innerText= `tus numeros ordenados de mayor a menor son: ${num3},${num2},${num1} `;

} else if(num1 < num3 && num3 < num2){
    document.getElementById("resultados").innerText= `tus numeros ordenados de menor a mayor son: ${num1},${num3},${num2} `;
    document.getElementById("otros").innerText= `tus numeros ordenados de mayor a menor son: ${num2},${num3},${num1} `;

}else if(num2 < num1 && num1 < num3){
    document.getElementById("resultados").innerText= `tus numeros ordenados de menor a mayor son: ${num2},${num1},${num3} `;
    document.getElementById("otros").innerText= `tus numeros ordenados de mayor a menor son: ${num3},${num1},${num2} `;

}else if(num2 < num3 && num3 < num1){
    document.getElementById("resultados").innerText= `tus numeros ordenados de menor a mayor son: ${num2},${num3},${num1} `;
    document.getElementById("otros").innerText= `tus numeros ordenados de mayor a menor son: ${num1},${num3},${num2} `;

}else if(num3 < num1 && num1 < num2){
    document.getElementById("resultados").innerText= `tus numeros ordenados de menor a mayor son: ${num3},${num1},${num2} `;
    document.getElementById("otros").innerText= `tus numeros ordenados de mayor a menor son: ${num2},${num1},${num3} `;

}else if(num3 < num2 && num2 < num1){
    document.getElementById("resultados").innerText= `tus numeros ordenados de menor a mayor son: ${num3},${num2},${num1} `;
    document.getElementById("otros").innerText= `tus numeros ordenados de mayor a menor son: ${num1},${num2},${num3} `;

}}

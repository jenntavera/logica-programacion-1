/*
Inicio
    Escribir "Ingrese el primer número: "
    Leer num1
    Escribir "Ingrese el segundo número: "
    Leer num2
    Escribir "Ingrese el tercer número: "
    Leer num3

    Si num1 > num2 entonces
        aux ← num1
        num1 ← num2
        num2 ← aux
    FinSi

    Si num1 > num3 entonces
        aux ← num1
        num1 ← num3
        num3 ← aux
    FinSi

    Si num2 > num3 entonces
        aux ← num2
        num2 ← num3
        num3 ← aux
    FinSi

    menor ← num1
    medio ← num2
    mayor ← num3

    Escribir "El menor es: ", menor
    Escribir "El del medio es: ", medio
    Escribir "El mayor es: ", mayor
Fin
*/
  let num1 = Number(prompt("Introduce un número"));
  let num2 = Number(prompt("Introduce un número"));
  let num3 = Number(prompt("Introduce un número"));
  let aux;

  if (num1 > num2) { 
    aux = num1;
    num1 = num2;
    num2 = aux;
  }

  if (num1 > num3) {
    aux = num1;
    num1 = num3; // menor
    num3 = aux;
  }

  if (num2 > num3) {
    aux = num2;
    num2 = num3;
    num3 = aux;
  }

  console.log(num3, num2, num1);
  console.log(num1, num2, num3);

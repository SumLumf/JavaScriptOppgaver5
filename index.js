// function Goodmorgen() {
//     return "Hei"
// }

// console.log(Goodmorgen());


// let tekst1 = "Liam ";
// let tekst2 = "Haagensen ";
// console.log(tekst1+tekst2);

// function kombtotekster(tekst1, tekst2) {
//     return `${tekst1}${tekst2}`;
// }

// console.log(kombtotekster(tekst1, tekst2));


// for (let i = 5; i < 9; i++) {
//     console.log(i);
// }


// let startverdi = 5;
// let sluttverdi = 8;

// function forloop(startverdi, sluttverdi) {
//     for (let i = startverdi; i <= sluttverdi; i++) {
//         console.log(i);
//     }
//     return "Alle tallene er skrevet ut på skjermen";
// }

// console.log(forloop(startverdi, sluttverdi));


// Oppgave 1
// Lag en JavaScript-funksjon som summerer tre tall som brukeren skriver inn via tastaturet. Bruk prompt for å ta inn tallene. 

// function summerTreTall() {
//     let tall1 = parseFloat(prompt("Skriv inn det første tallet:"));
//     let tall2 = parseFloat(prompt("Skriv inn det andre tallet:"));
//     let tall3 = parseFloat(prompt("Skriv inn det tredje tallet:"));
//     let sum = tall1 + tall2 + tall3;
//     return `Summen av de tre tallene er: ${sum}`;
// }

// console.log(summerTreTall());   

// Oppgave 2
// Generer to tilfeldige tall mellom 0 og 10 ved hjelp av Math.random(). Lag en funksjon som sammenligner disse tallene og viser et resultat 

// function sammenlignTilfeldigeTall() {
//     let tall1 = Math.floor(Math.random() * 11);
//     let tall2 = Math.floor(Math.random() * 11);
   
//     if (tall1 > tall2) {
//         return `Det første tallet (${tall1}) er større enn det andre tallet (${tall2}).`;
//     } else if (tall1 < tall2) {
//         return `Det andre tallet (${tall2}) er større enn det første tallet (${tall1}).`;
//     } else {
//         return `Begge tallene er like (${tall1}).`;
//     }
// }

// console.log(sammenlignTilfeldigeTall());

// Oppgave 3
// Lag en kalkulatorfunksjon som tar to tall fra brukeren via prompt, samt en operasjon (+, -, * eller /). Funksjonen skal returnere riktig resultat basert på operasjonen. Eksempler

// function kalkulator() {
//     let tall1 = parseFloat(prompt("Skriv inn det første tallet:"));
//     let tall2 = parseFloat(prompt("Skriv inn det andre tallet:"));
//     let operasjon = prompt("Skriv inn operasjonen (+, -, * eller /):");
//     let resultat;
//     switch (operasjon) {
//         case "+":
//             resultat = tall1 + tall2;   
//             break;
//         case "-":
//             resultat = tall1 - tall2;
//             break;
//         case "*":
//             resultat = tall1 * tall2;
//             break;
//         case "/":
//             if (tall2 !== 0) {
//                 resultat = tall1 / tall2;
//             } else {
//                 return "Feil: Kan ikke dele på null.";
//             }
//             break;
//         default:
//             return "Ugyldig operasjon. Vennligst bruk +, -, * eller /.";
//     }   
//     return `Resultatet av ${tall1} ${operasjon} ${tall2} er: ${resultat}`;
// }

// console.log(kalkulator());

// Oppgave 4
// Lag en JavaScript-funksjon som genererer et tilfeldig tall mellom to verdier som brukeren skriver inn via tastaturet. Bruk Math.random() og While Loop i funksjonen. 

// function genererTilfeldigTall() {
//     let minVerdi = parseInt(prompt("Skriv inn minimumsverdien:"));
//     let maxVerdi = parseInt(prompt("Skriv inn maksimumsverdien:"));
//     let tilfeldigTall;
//     while (true) {
//         tilfeldigTall = Math.floor(Math.random() * (maxVerdi - minVerdi + 1)) + minVerdi;
//         if (tilfeldigTall >= minVerdi && tilfeldigTall <= maxVerdi) {
//             break;
//         }
//     }
//     return `Det tilfeldige tallet mellom ${minVerdi} og ${maxVerdi} er: ${tilfeldigTall}`;
// }   

// console.log(genererTilfeldigTall());

// Oppgave 5
// Lag en funksjon som genererer 10 tilfeldige tall mellom 1 og 20 ved hjelp av Math.random() og en for-løkke. Funksjonen skal finne og returnere summen av disse tallene. 

// function summerTilfeldigeTall() {
//     let sum = 0;
//     for (let i = 0; i < 10; i++) {
//         let tilfeldigTall = Math.floor(Math.random() * 20) + 1;
//         sum += tilfeldigTall;
//     }
//     return `Summen av de 10 tilfeldige tallene er: ${sum}`;
// }

// console.log(summerTilfeldigeTall());

// Oppgave 6
// Skriv en funksjon der datamaskinen genererer et tilfeldig tall mellom 1 og 100 ved bruk av Math.random(). Brukeren skal prøve å gjette tallet ved å skrive inn et tall i en prompt. Funksjonen skal fortsette å kjøre med en while-løkke til brukeren gjetter riktig. 

// function gjettTallet() {
//     let tilfeldigTall = Math.floor(Math.random() * 100) + 1;
//     let gjetning = null;
//     while (gjetning !== tilfeldigTall) {
//         gjetning = parseInt(prompt("Gjett et tall mellom 1 og 100:"));
//         if (gjetning < tilfeldigTall) {
//             alert("For lavt! Prøv igjen.");
//         } else if (gjetning > tilfeldigTall) {
//             alert("For høyt! Prøv igjen.");
//         } else {
//             alert("Gratulerer! Du gjettet riktig tall.");
//         }
//     }
// }

// gjettTallet();

// Oppgave 7
// Lag en funksjon som tar 5 tall fra brukeren via prompt (en om gangen). Bruk en for-løkke til å finne hvilke tall som er større enn 10. Vis de tallene i en melding. 

// function finnTallOverTi() {
//     let tallOverTi = [];
//     for (let i = 0; i < 5; i++) {
//         let tall = parseFloat(prompt("Skriv inn et tall:"));
//         if (tall > 10) {
//             tallOverTi.push(tall);
//         }
//     }
//     return `Tallene større enn 10 er: ${tallOverTi.join(", ")}`;
// }    

// console.log(finnTallOverTi());

// Oppgave 8
// Skriv en funksjon som simulerer kast av to terninger ved hjelp av Math.random(). Bruk en while-løkke som fortsetter å kaste terningene til begge terningene viser 6. Hold oversikt over hvor mange kast som måtte til. 

// function kastTerninger() {
//     let kastCount = 0;
//     let terning1, terning2;
//     do {
//         terning1 = Math.floor(Math.random() * 6) + 1;
//         terning2 = Math.floor(Math.random() * 6) + 1;
//         kastCount++;
//     } while (terning1 !== 6 || terning2 !== 6);
//     return `Det tok ${kastCount} kast for å få to seksere.`;
// }    

// console.log(kastTerninger());



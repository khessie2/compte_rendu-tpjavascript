// function isListEven(listNombre){
//     for(let i = 0; i<listNombre.lenght;i++){
//         if(listNombre[i]%2!=0){
//             return false
//         }
//     }
//     return true
// }
// let liste = [1,6,9]
//console.log(isListEven(liste))
 

    //   if(note<0 || note>20){
        // return false;

    // }
//      else if (note>14){
//         return ("bonneNote");

//     }
//     else{
//         return ("note normale") ;
//     }
    

//  }
// let nombre = 15;
// console.log(bonneNote(nombre));
 
//  let bool = true;
//  function inverbool(booléen){
//      !booléen;
    

//     }
//  console.log(inverbool(bool) );


//  let list = [3,4,5,7,8]
// function trouveIndex(liste,nombre){
//     for(let i = 0; i<liste.length;i=i+1){
//         if(liste[i]==nombre){
//             console.log(i);
            
//             return i
//         }
//     }
// }
// trouveIndex(list, 8);
// 

// let list = [16,1,1,2,2,3,4]
// function supprimeDoublons(liste){
//     let newliste = [];
//     for(let  i = 0; i<liste.length;i=i+1){
//         if(!newliste.includes(liste[i])){
//             newliste.push(liste[i]);
//         }
//     }
//     return newliste;

// } 
// console.log(supprimeDoublons(list));


// const liste = [11,34,22,76,31,12,29];
// const indicesPairs = [];
// const indicesImpairs = [];
// for (let i = 0; i<liste.length;i=i+1){
//     if (i % 2 === 0){
//         indicesPairs.push(liste[i]);
//     }else{
//         indicesImpairs.push(liste[i]);
//     }
// }
// console.log(indicesPairs);
// console.log(indicesImpairs);


// const voiture1 = {
//     marque: "Renault",
//     modele: "Clio",
//     prix: 13000
// };
// const voiture2 ={
//     marque: "Renault",
//     modele: "Megane",
//     prix: 18000,
// };
// if(voiture1.prix > voiture2.prix){
//     console.log("voiture la plus chere :" , voiture1.marque , " " , voiture1.modele )
//    } else if(voiture1.prix < voiture2.prix){
//  console.log ("voiture la plus chere :" , voiture2.marque , " " , voiture2.modele)
//    }   
   
// const tableau50 = [523, 12, 87, 432, 234, 91, 678, 45, 234, 12,
// 876, 34, 210, 56, 789, 123, 345, 987, 54, 321,
// 432, 210, 654, 76, 89, 12, 98, 765, 234, 567,
// 890, 12, 345, 678, 901, 234, 567, 123, 876, 543,
// 12, 345, 678, 234, 567, 89, 90, 123, 456, 789

// ];
// let max = tableau50[0];
// for(let i = 0; i<tableau50.length;i=i+1){
//     if(tableau50[i]>max){
//         max = tableau50[i];
//     }
// }
// console.log("le plus grand nombreest:",max);

// const tableau50 = [ 
// 523, 12, 87, 432, 234, 91, 678, 45, 234, 12, 
// 876, 34, 210, 56, 789, 123, 345, 987, 54, 321, 
// 432, 210, 654, 76, 89, 12, 98, 765, 234, 567, 
// 890, 12, 345, 678, 901, 234, 567, 123, 876, 543, 
// 12, 345, 678, 234, 567, 89, 90, 123, 456, 789
// ];

// let multipleSDE6 = [];
// for(let i = 0; i<tableau50.length;i=i+1){
//     if(tableau50[i] %6===0){
//         multipleSDE6.push(tableau50[i]);
//     }
// }
// console.log(multipleSDE6);

// function multipleSDE(tab,n){
//     let resultat = [];
// for(i = 0 ; i<tab.length;i=i+1){
//     if(tab[i]%n===0){
//         resultat.push(tab[i]);

//     }
// } 
// return resultat
// }
// const tableau50 = [ 
// 523, 12, 87, 432, 234, 91, 678, 45, 234, 12, 
// 876, 34, 210, 56, 789, 123, 345, 987, 54, 321, 
// 432, 210, 654, 76, 89, 12, 98, 765, 234, 567, 
// 890, 12, 345, 678, 901, 234, 567, 123, 876, 543, 
// 12, 345, 678, 234, 567, 89, 90, 123, 456, 789 
// ];
// const resultat = multipleSDE(tableau50, 6);
// console.log(resultat);
let voyelle = ["a","i","u","e","o","y"];
const phrase = "Bonjour à tous, et bon courage";
let resultat = "";
for(i = 0; i<phrase.length;i=i+1){
    if(voyelle.includes(phrase[i])){
        resultat += "*"
    }else{
        resultat += phrase[i];
    }
}
console.log(resultat);
    
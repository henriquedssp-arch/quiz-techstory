const gab = {
            q1:{
              rspcr: "Através de circuitos e válvulas eletrônicas", 
              expli: "Os primeiros computadores usavam circuitos e válvulas eletrônicas para fazer operações lógicas."
            },             
              
             q2:{
                rspcr: "1995",  
                expli: "A internet começou a ser utilizada comercialmente no Brasil em 1995 depois de experimentos feitos pela Embratel."           
               }, 
             q3:{ 
                 rspcr: "1985",
                 expli: "O Windows 1.0 foi lançado em 1985 para ser a interface gráfica do MS-DOS."
             }, 
             q4:{ 
                  rspcr: "Douglas Engelbart",
                  expli: "O pesquisador Douglas Engelbart criou o mouse a partir de uma caixa de madeira com um botão vermelho e um cabo, que lembrava um rato."
             },
             q5:{
                   rspcr: "Fortran e COBOL",
                   expli: "Os computadores antigos da década de 1950 usavam Fortran e COBOL. São duas das linguagens de alto nível mais antigas."
             },     
             q6:{ 
                  rspcr: "17 de maio",
                  expli: "No ano de 2007, a ONU estabeleceu o dia 17 de maio como o dia mundial da internet."
             }, 
             q7:{
                  rspcr: "Guerra Fria", 
                  expli: "Durante a Guerra Fria, os EUA criaram  uma rede de comunicação entre militares e universidades para resistir a ataques da URSS e terem comunicação segura."
             },            
                    q8:{ 
                    rspcr: "5,6 bilhões",
                    expli: "De acordo com dados União Internacional de Telecomunicações(UIT), 5,6 bilhões de pessoas estão conectadas globalmente."
                    },             
                    q9:{ 
                           rspcr: "Ábaco",
                           expli: "O ábaco, criado a milhares de anos, serve para fazer cálculos manuais. É considerado o primeiro computador da história."
                    }, 
             q10:{
                   rspcr: "Tim Berners Lee",
                   expli: "O físico e cientista britânico Tim Berners Lee criou a World Wide Web(WWW) para facilitar a troca de informações entre cientistas."
             }           
                  };

             const respostas = JSON.parse(localStorage.getItem("respostas"));
             const div = document.getElementById("rsp");


let certo = 0;
let total = Object.keys(gab).length;
let html = "<ol>";


for(let questao in gab){
    const correto = gab[questao].rspcr;
    const expli = gab[questao].expli;
    const resposta = respostas?.[questao] || "não respondido";

    if(resposta === gab[questao].rspcr){
       certo++
       html+=` 
           <li class = "correto"> 
            Questão ${questao.slice(1)}: ✅ correto<br>
            <em>${expli}</em>
            </li>`;

    }else{
       html+=`
             <li class = "errado">
                Questão ${questao.slice(1)}: ❌ errado(correto: ${gab[questao].rspcr.toUpperCase()})<br>
                <em>${expli}</em>
                </li>`;
    }

   



}

   html += "</ol>";
   html += `<p><strong>Total de acertos:</strong>${certo} de ${total}</p>`;
   div.innerHTML = html;
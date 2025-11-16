const gab = {
            q1:{
              rspcr: "Digital Equipment Corporation", 
              expli: "O computador PDP-1 foi criado pela empresa Digital Equipment Corporation."
            },             
              
             q2:{
                rspcr: "IBM",  
                expli: "O presidente Arthur Bernardes autorizou a IBM de funcionar no Brasil em 1927."           
               }, 
             q3:{ 
                 rspcr: "System/360",
                 expli: "O computador System/360 da IBM foi o primeiro a utilizar chips."
             }, 
             q4:{ 
                  rspcr: "Universidade de Maryland e a UFRJ",
                  expli: "A internet chegou a Brasil com a contribuição da universidade de Maryland dos EUA e a UFRJ."
             },
             q5:{
                   rspcr: "1947",
                   expli: "O primeiro 'bug' aconteceu 1947, quando uma mariposa ficou presa no computador Harvard Mark II, prejudicando o funcionamento."
             },     
             q6:{ 
                  rspcr: "Patinho Feio",
                  expli: "O primeiro computador brasileiro, desenvolvido em 1971 na USP, foi chamado de patinho feio."
             }, 
             q7:{
                  rspcr: "Calcular o censo nos EUA", 
                  expli: "A mesa de Hollerith foi utilizada nos EUA para fazer o censo em 1890."
             },            
                    q8:{ 
                    rspcr: "1995",
                    expli: "O Comitê Gestor da Internet (CGI) no Brasil foi criado em 1995."
                    },             
                    q9:{ 
                           rspcr: "Ada Lovelace",
                           expli: "Ada Lovelace, filha do poeta Lord Byron, criou o primeiro algoritmo para ser executado por uma máquina. Ela é considerada a primeira programadora."
                    }, 
             q10:{
                   rspcr: "Um provedor",
                   expli: "O Alternex foi o primeiro provedor de acesso à internet do Brasil. Funcionava desde 1989."
             }           
                  };

             const respostas = JSON.parse(localStorage.getItem("respostas3"));
             const div = document.getElementById("rsp3");


let certo = 0;
let total = Object.keys(gab).length;
let html = "<ol>";


for(let questao in gab){
    const correto = gab[questao];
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
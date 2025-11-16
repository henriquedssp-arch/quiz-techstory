const gab = {
            q1:{
              rspcr: "Departamento de Águas e Esgotos", 
              expli: "O Univac foi adquirido pelo governo de São Paulo para modernizar a emissão de contas de água e esgoto."
            },             
              
             q2:{
                rspcr: "IBM-1401",  
                expli: "O IBM-1401 trouxe os computadores para as empresas e tinha uma impressora rápida para época."           
               }, 
             q3:{ 
                 rspcr: "COBRA",
                 expli: "A COBRA foi fundada em 1974 com o objetivo de desenvolver a indústria da informática no Brasil. Atualmente é o braço tecnológico do Banco do Brasil"
             }, 
             q4:{ 
                  rspcr: "ARPANET",
                  expli: "A ARPANET foi a primeira rede de computadores desenvolvida pelo Departamento de Defesa dos EUA para conectar instituições de pesquisa com instuições do governo."
             },
             q5:{
                   rspcr: "Gottfried Leibniz",
                   expli: "O matemático alemão Gottfried Leibniz desenvoleu o sistema binário no século XVIII."
             },     
             q6:{ 
                  rspcr: "Colossus",
                  expli: "Colossus foi o computador criado em 1943 para decifrar a mensagens dos nazistas durante a Segunda Guerra Mundial."
             }, 
             q7:{
                  rspcr: "1971", 
                  expli: "A Intel produziu seu primeiro processador, o INTEL 4004 em 1971 para a empresa japonesa Busicom para utilizar em calculadoras."
             },            
                    q8:{ 
                    rspcr: "1983",
                    expli: "O protocolo TCP/IP foi implantado em 1983, substituindo o protocolo NCP para criar uma rede descentralizada."
                    },             
                    q9:{ 
                           rspcr: "Ray Tomlinson",
                           expli: "Ray Tomlinson enviou o primeiro e-mail em 1971 entre dois computadores."
                    }, 
             q10:{
                   rspcr: "Máquina Analítica",
                   expli: "Charles Babbage criou a máquina analítica em 1834. Era um aparelho mecânico que executava comandos através de cartões perfurados"
             }           
                  };

             const respostas = JSON.parse(localStorage.getItem("respostas2"));
             const div = document.getElementById("rsp2");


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
const listaAmigos = []; //Lista onde ficará os nomes de amigos que participará do sorteio do amigo secreto.

function comprimentoListaAmigos(){
    return listaAmigos.length;
}

function capturarNomeAmigo(){ //Função que retorna o nome de amigo inputado pelo usuário.
    return document.getElementById('nome-amigo').value;
}

function validarNomeParaLista(nomeAmigo){ //Função que valida nome antes de ser adicionado na lista de amigos.
    const regex = /^[\p{L}\s'-]+$/u;

    if(listaAmigos.includes(nomeAmigo)){
        alert("Não é possível adicionar na lista, esse nome já existe!");
        limparInputNomeAmigo();
        return;

    }else if(!regex.test(nomeAmigo)){
        alert("Nome preenchido é inválido, escolha outro!");
        limparInputNomeAmigo();
        return;
    }

    return true;
}

function povoarListaAmigos(nomeAmigo){ //Função que adiciona o nome válido para a lista de amigos.
    listaAmigos.push(nomeAmigo);
}

function campoAmigosIncluidos(){ //Função que retorna o bloco html de amigos incluidos.
    return document.getElementById('lista-amigos');
}

function validarPovoarCampoAmigosIncluidos(){ //Função que valida a entrada de um nome inputado na lista de amigos incluídos no sorteio.
    const campo = campoAmigosIncluidos();
    const comprimentoLista = comprimentoListaAmigos();

    if(comprimentoLista === 10){
        alert("O limite de amigos para o sorteio de amigo secreto é 10!");
        limparInputNomeAmigo();
        return;
    }

    return true;
    
}

function adicionarEventoTagHTML(span,evento,funcao){ //Função para adicionar evento em uma tag html.
    return span.addEventListener(evento,funcao);
}

function povoarCampoAmigosIncluidos(nomeAmigo){ //Função que povoa o campo de amigos incluidos que participarão do sorteio.
    const campo = campoAmigosIncluidos();
    const comprimentoLista = comprimentoListaAmigos();


    const span = document.createElement("span");


    if(comprimentoLista !== 0){
        span.textContent += `, ${nomeAmigo}`;
    }else{
        span.textContent += `${nomeAmigo}`;
    }

    adicionarEventoTagHTML(span,"click",excluirAmigo);
    
    campo.appendChild(span); 
}

function removerNomeNaListaECampo(campo,spanParaRemover,listaAmigos,indiceDoAmigoExcluido){ //Função que remove o nome excluído do campo de amigos incluídos e lista.
    campo.removeChild(spanParaRemover);
    listaAmigos.splice(indiceDoAmigoExcluido,1);
}


function tratarVirgulaNomePosterior(listaAmigos, listaNomes){ //Função que trata o caso do nome com vírgula na hora da exclusão de nome.
    if(listaAmigos.length > 1){
        listaNomes[1].textContent = listaNomes[1].textContent.replace(',','').trim();
    }
}


function excluirAmigo(){ //Função que contém a funcionalidade de remover amigo da lista de amigos incluídos.
    const campo = campoAmigosIncluidos();
    const listaNomes = campo.children;
    const spanParaRemover = event.target;
    const amigoExcluido = event.target.textContent.replace(',','').trim(); 
    const indiceDoAmigoExcluido = listaAmigos.indexOf(amigoExcluido);

    if(listaAmigos[0] === amigoExcluido){
        tratarVirgulaNomePosterior(listaAmigos, listaNomes);
        removerNomeNaListaECampo(campo,spanParaRemover,listaAmigos,indiceDoAmigoExcluido);
    }else{
        removerNomeNaListaECampo(campo,spanParaRemover,listaAmigos,indiceDoAmigoExcluido);
    }

}

function campoListaSorteio(){ //Função que retorna o campo onde os nomes sorteados ficarão.
    return document.getElementById('lista-sorteio');
}

function povoarListaSorteio(){ //Função que povoa o campo html no qual é exibido os nomes sorteados.
    const campoSorteio = campoListaSorteio();
    campoSorteio.innerHTML = '';
    const comprimentoLista = comprimentoListaAmigos();

    for(let i = 0; i <= comprimentoLista - 1; i++){
        if(i === comprimentoLista - 1){
            campoSorteio.innerHTML += `${listaAmigos[i]} -> ${listaAmigos[0]}<br>`; 
        }else{
            campoSorteio.innerHTML += `${listaAmigos[i]} -> ${listaAmigos[i + 1]}<br>`; 
        }
    }
    
}

function embaralharListaAmigos(array) { //Função que utiliza algoritmo de fisher yates cru para embaralhar elementos de uma lista.
    for (let i = array.length - 1; i > 0; i--) {
        // Gera um índice aleatório entre 0 e i
        const j = Math.floor(Math.random() * (i + 1));

        // Troca os elementos array[i] e array[j]
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}


function adicionar(){ //Função que adiciona os nomes ao campo de amigos incluídos, é a função principal pois controla a maioria das funções auxiliares.
    const nomeAmigo = capturarNomeAmigo();
    const validacaoNome = validarNomeParaLista(nomeAmigo);
    const validacaoComprimentoCampoAmigos = validarPovoarCampoAmigosIncluidos();

    if(validacaoNome && validacaoComprimentoCampoAmigos){
        povoarCampoAmigosIncluidos(nomeAmigo);
        povoarListaAmigos(nomeAmigo);
        limparInputNomeAmigo();
    }
    
}

function validarSorteio(){ //Função que valida o sorteio antes de ser exibido na aplicação.
    const comprimentoLista = comprimentoListaAmigos();

    if(comprimentoLista >= 3){
        return true;
    }else{
        alert("Para realizar o sorteio, deve haver ao menos 3 participantes!");
    }
    
    return;
}

function sortear(){ //Função que faz o sorteio ser exibido na aplicação.
    const validacaoSorteio = validarSorteio(); 

    if(validacaoSorteio){ //Se a quantidade de integrantes for par, o fluxo do sorteio continuará.
        embaralharListaAmigos(listaAmigos);
        povoarListaSorteio();
    }
}

function limparInputNomeAmigo(){
    document.getElementById('nome-amigo').value = '';
}

function reiniciar(){ //Função que reinicia a lista de amigos e os inputs da aplicação.
    listaAmigos.length = [];
    document.getElementById('nome-amigo').value = '';
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}







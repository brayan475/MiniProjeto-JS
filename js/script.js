var urgencia = false;
var coresPadrao = [' borda-azul', ' borda-verde', ' borda-roxa'];
var index = 0;

function mudarUrgencia() {
    urgencia = !urgencia;

    var statusUrgencia = document.getElementById('statusUrgencia');

    if (urgencia) {
        statusUrgencia.textContent = 'Urgente';
        statusUrgencia.className = 'status-urgencia urgente';
        adicionarNota();
    }
 else {
    statusUrgencia.textContent = 'Nao Urgente';
    statusUrgencia.className = 'status-urgencia nao-urgente';
    
}
}





function adicionarNota() {
    var classBg;
    var campoNota = document.getElementById('campoNota');
    var texto = campoNota.value.trim();

    if (texto === '') {
        alert('Digite uma nota!');
        campoNota.focus();
        return;
    }

    if (urgencia) {
        var listaNotas = document.getElementById('listaUrgentes');
        classBg = 'bg-vermelho';
    } else {
        var listaNotas = document.getElementById('listaNaoUrgentes');
        classBg = 'bg-amarelo';
    }

    var corBorda = coresPadrao[index];
    index = (index + 1) % coresPadrao.length;

    var divNota = document.createElement('div');
    divNota.className = 'nota ' + classBg + corBorda;

    var p = document.createElement('p');
    p.textContent = texto;
    divNota.appendChild(p);

    var removerBtn = document.createElement('button');
    removerBtn.textContent = "Remover";
    removerBtn.classList.add('btn-apagar');
    removerBtn.onclick = function () {
        divNota.remove();
    };
    divNota.appendChild(removerBtn);


    listaNotas.appendChild(divNota);

    campoNota.value = '';
    campoNota.focus();

}


function apagarTudo() {
    var listaUrgentes = document.getElementById('listaUrgentes');
    var listaNaoUrgentes = document.getElementById('listaNaoUrgentes');
    listaUrgentes.innerHTML = '';
    listaNaoUrgentes.innerHTML = '';
}



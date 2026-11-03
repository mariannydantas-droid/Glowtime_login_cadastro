
 // ==========================================
 // GLOWTIME - CALENDÁRIO E AGENDAMENTO
 // ==========================================

 // DATA DE HOJE
const hoje = new Date();

 // MÊS EXIBIDO
let mesAtual = new Date(
    hoje.getFullYear(),
    hoje.getMonth(),
    1
);

 // DADOS SELECIONADOS
let dataSelecionada = null;
let profissionalSelecionado = null;

 // ELEMENTOS DO HTML
const calendario = document.getElementById("calendar-days-grid");
const mesAno = document.getElementById("calendar-month-year");
const botaoAnterior = document.getElementById("prev-month");
const botaoProximo = document.getElementById("next-month");
const botaoHoje = document.getElementById("today-btn");
const horarioSelect = document.getElementById("time-select");
const profissionais = document.querySelectorAll(".prof-item");
const botaoAgendar = document.getElementById("agendar-btn");

 // MODAL DE CONFIRMAÇÃO
const elementoModal = document.getElementById("modalAgendamento");
const campoDataModal = document.getElementById("modal-data");
const campoHorarioModal = document.getElementById("modal-horario");
const campoProfissionalModal = document.getElementById("modal-profissional");

 // NOMES DOS MESES
const nomesMeses = [
    "Janeiro", "Fevereiro", "Março", "Abril",
    "Maio", "Junho", "Julho", "Agosto",
    "Setembro", "Outubro", "Novembro", "Dezembro"
];

 // DIAS DA SEMANA
const diasSemana = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

 // ==========================================
 // MOSTRAR AVISO
 // ==========================================

function mostrarAviso(mensagem) {
    const textoAviso = document.getElementById("modal-aviso-texto");
    const elementoAviso = document.getElementById("modalAviso");

    if (textoAviso && elementoAviso && window.bootstrap) {
        textoAviso.textContent = mensagem;

        const modal = bootstrap.Modal.getOrCreateInstance(elementoAviso);
        modal.show();
    } else {
        alert(mensagem);
    }
}

 // ==========================================
 // CARREGAR HORÁRIOS
 // ==========================================

function carregarHorarios() {
    horarioSelect.innerHTML = "";

    if (!dataSelecionada) {
        horarioSelect.innerHTML =
            '<option value="">Escolha uma data primeiro</option>';
        return;
    }

    const horarios = [
        "09:00", "10:00", "11:00", "13:00",
        "14:00", "15:00", "16:00", "17:00"
    ];

    horarioSelect.innerHTML =
        '<option value="">Escolha um horário</option>';

    horarios.forEach(function(horario) {
        const opcao = document.createElement("option");

        opcao.value = horario;
        opcao.textContent = horario;

        horarioSelect.appendChild(opcao);
    });
}

 // ==========================================
 // MOSTRAR CALENDÁRIO
 // ==========================================

function mostrarCalendario() {
    const ano = mesAtual.getFullYear();
    const mes = mesAtual.getMonth();

    mesAno.textContent = `${nomesMeses[mes]} ${ano}`;
    calendario.innerHTML = "";

    // Dias da semana
    diasSemana.forEach(function(dia) {
        const elemento = document.createElement("div");

        elemento.classList.add("calendar-day-head");
        elemento.textContent = dia;

        calendario.appendChild(elemento);
    });

    // Primeiro dia do mês
    const primeiroDia = new Date(ano, mes, 1);
    let diaSemana = primeiroDia.getDay();

    if (diaSemana === 0) {
        diaSemana = 6;
    } else {
        diaSemana--;
    }

    // Quantidade de dias do mês
    const quantidadeDias = new Date(ano, mes + 1, 0).getDate();
    const diasMesAnterior = new Date(ano, mes, 0).getDate();

    // Dias do mês anterior
    for (let i = diaSemana - 1; i >= 0; i--) {
        const elemento = document.createElement("div");

        elemento.classList.add("calendar-day", "other-month");
        elemento.textContent = diasMesAnterior - i;

        calendario.appendChild(elemento);
    }

    // Data de hoje sem horário
    const hojeSemHora = new Date(
        hoje.getFullYear(),
        hoje.getMonth(),
        hoje.getDate()
    );

    // Dias do mês atual
    for (let dia = 1; dia <= quantidadeDias; dia++) {
        const elemento = document.createElement("div");

        elemento.classList.add("calendar-day");
        elemento.textContent = dia;

        const data = new Date(ano, mes, dia);

        // Marcar hoje
        if (
            data.getDate() === hoje.getDate() &&
            data.getMonth() === hoje.getMonth() &&
            data.getFullYear() === hoje.getFullYear()
        ) {
            elemento.classList.add("active-day");
        }

        // Marcar data selecionada
        if (
            dataSelecionada &&
            data.getDate() === dataSelecionada.getDate() &&
            data.getMonth() === dataSelecionada.getMonth() &&
            data.getFullYear() === dataSelecionada.getFullYear()
        ) {
            elemento.classList.add("selected-day");
        }

        // Desabilitar datas passadas
        if (data < hojeSemHora) {
            elemento.classList.add("disabled-day");
        } else {
            elemento.addEventListener("click", function() {
                dataSelecionada = new Date(ano, mes, dia);

                mostrarCalendario();
                carregarHorarios();

                console.log("Data escolhida:", dataSelecionada);
            });
        }

        calendario.appendChild(elemento);
    }

    // Completar as células
    const totalDias = diaSemana + quantidadeDias;
    const quantidadeCelulas = totalDias > 35 ? 42 : 35;
    const diasProximoMes = quantidadeCelulas - totalDias;

    for (let dia = 1; dia <= diasProximoMes; dia++) {
        const elemento = document.createElement("div");

        elemento.classList.add("calendar-day", "other-month");
        elemento.textContent = dia;

        calendario.appendChild(elemento);
    }
}

 // ==========================================
 // BOTÕES DO CALENDÁRIO
 // ==========================================

botaoAnterior.addEventListener("click", function() {
    mesAtual.setMonth(mesAtual.getMonth() - 1);
    mostrarCalendario();
});

botaoProximo.addEventListener("click", function() {
    mesAtual.setMonth(mesAtual.getMonth() + 1);
    mostrarCalendario();
});

botaoHoje.addEventListener("click", function() {
    mesAtual = new Date(
        hoje.getFullYear(),
        hoje.getMonth(),
        1
    );

    dataSelecionada = new Date(
        hoje.getFullYear(),
        hoje.getMonth(),
        hoje.getDate()
    );

    mostrarCalendario();
    carregarHorarios();
});

 
 // ==========================================
 // SELECIONAR PROFISSIONAL
 // ==========================================

profissionais.forEach(function(profissional) {

    profissional.addEventListener("click", function() {

        // Retirar a seleção anterior
        profissionais.forEach(function(item) {
            item.classList.remove("selected");
        });

        // Marcar o profissional escolhido
        profissional.classList.add("selected");

        // Guardar o profissional escolhido
        profissionalSelecionado = profissional;

        console.log(
            "Profissional escolhido:",
            profissional.textContent.trim()
        );

    });

});

 // ==========================================
 // CONFIRMAR AGENDAMENTO
 // ==========================================

botaoAgendar.addEventListener("click", function() {
    const horario = horarioSelect.value;

    if (!dataSelecionada) {
        mostrarAviso("Por favor, selecione uma data.");
        return;
    }

    if (!horario) {
        mostrarAviso("Por favor, selecione um horário.");
        return;
    }

    if (!profissionalSelecionado) {
        mostrarAviso("Por favor, selecione um profissional.");
        return;
    }

    // Preparar os dados para o modal
    const dataFormatada = dataSelecionada.toLocaleDateString("pt-BR");
    const nomeProfissional = profissionalSelecionado.textContent.trim();

    campoDataModal.textContent = dataFormatada;
    campoHorarioModal.textContent = horario;
    campoProfissionalModal.textContent = nomeProfissional;

    // Abrir modal de confirmação
    if (elementoModal && window.bootstrap) {
        const modal = bootstrap.Modal.getOrCreateInstance(elementoModal);
        modal.show();
    } else {
        alert(
            "Agendamento conferido!\n\n" +
            "Data: " + dataFormatada + "\n" +
            "Horário: " + horario + "\n" +
            "Profissional: " + nomeProfissional
        );
    }
});

 // ==========================================
 // INICIAR
 // ==========================================

mostrarCalendario();
carregarHorarios();

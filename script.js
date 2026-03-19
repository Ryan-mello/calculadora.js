const v = document.getElementById("visor");

function f(n, callback) {
    if (callback) {
        v.value = callback(v.value, n);
    } else {
        v.value += n;
    }
}

function evitarDuplicado(valorAtual, novoValor) {
    const operadores = ["+", "-", "*", "/"];

    for (let i = 0; i < operadores.length; i++) {
        if (
            valorAtual.endsWith(operadores[i]) &&
            operadores.includes(novoValor)
        ) {
            return valorAtual;
        }
    }

    return valorAtual + novoValor;
}

const c = () => {
    if (v.value.length > 0) {
        v.value = "";
    }
};

const r = () => {
    if (v.value === "") {
        v.value = "0";
    } else {
        try {
            v.value = eval(v.value);
        } catch {
            v.value = "Erro";
        }
    }
};
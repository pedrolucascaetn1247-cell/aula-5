function calcular() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');

    if (peso > 0 && altura > 0) {
        const imc = (peso / (altura * altura)).toFixed(2);
        let classificacao = '';

        if (imc < 18.5) {
            classificacao = 'Abaixo do peso';
        } else if (imc < 25) {
            classificacao = 'Peso normal';
        } else if (imc < 30) {
            classificacao = 'Sobrepeso';
        } else {
            classificacao = 'Obesidade';
        }

        resultado.innerHTML = `Seu IMC é <strong>${imc}</strong><br>(${classificacao})`;
        resultado.style.color = "#2c3e50";
    } else {
        resultado.innerHTML = "Por favor, insira valores válidos.";
        resultado.style.color = "red";
    }
}
// document.addEventListener('DOMContentLoaded', function () {
//    document.getElementById('btn-buscar-cep').addEventListener('click', function () {
//        const xhttp = new XMLHttpRequest();
//        const cep = document.getElementById('cep').value;
//        const endpoint = `https://viacep.com.br/ws/${cep}/json`;
//        xhttp.open('GET', endpoint);
//        xhttp.send();
//      
       
        // https:viacep.com.br/ws/01001000/json/ 
//    })
//})

$(document).ready(function buscaEndereco() {
    $('#cep').mask('00000-000');

    $('#btn-buscar-cep').click(function(e){
        var cep = $('#cep').val();
        var endpoint = `https://viacep.com.br/ws/${cep}/json`;
        var button = $(this);
        $(button).find('i').addClass('d-none');
        $(button).find('span').removeClass('d-none');

        // $.ajax(endpoint).done(function (resposta) {
        // 

        // setInterval(function () {
        //     $(button).find('i').removeClass('d-none');
        //     $(button).find('span').addClass('d-none');
        // }, 4000);

        
        fetch(endpoint).then(function (resposta) {
            return resposta.json()
        })
        .then(function(json){
            const logradouro = json.logradouro
            const bairro = json.bairro
            const localidade = json.localidade
            const estado = json.uf
            const endereco = `${logradouro}, ${bairro} - ${localidade} - ${estado}`;
            $('#endereco').val(endereco);
        })  
        .catch(function(error){
            alert("Ocorreu um erro ao buscar o endereço, tente mais tarde")
        })
        .finally(function(){
            setTimeout(function(){
                $(button).find('i').removeClass('d-none');
                $(button).find('span').addClass('d-none');
            }, 1000) 
        })   
    })

    $('#form').submit(function(evento){
        evento.preventDefault();
        if ($('#nome').val().length == 0) {
            throw new Error("Digite um nome");
        }
    })
})
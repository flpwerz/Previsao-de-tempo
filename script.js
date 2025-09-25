let chave = "5f8bda4051800457aba96ec429d6ece2";


const clique = () => {
    const cidade = document.querySelector(".input-cidade").value;
 
    if(!cidade){
        alert("Inserir o nome da cidade")}
    else{
        Buscarcidade(cidade);
    }
}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&lang={pt br}

    const Buscarcidade = async (cidade) => {   
        let dados = await fetch(
            "https://api.openweathermap.org/data/2.5/weather?q=" +
            cidade +
            "&appid=" +
            chave +
            "&lang=pt_br" +
            "&units=metric")
            .then(res => res.json())

        console.log(dados);
        colocanatela(dados);
    }


function colocanatela(dados){
    document.querySelector('.nome-cidade').innerHTML = dados.name;
    document.querySelector('.temp').innerHTML = Math.round(dados.main.temp) +"°C";
    document.querySelector(".descricao").innerHTML = "Descrição: " + dados.weather[0].description;
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";
    document.querySelector("img").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";

}
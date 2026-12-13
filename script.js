var url = new URLSearchParams(window.location.search);
var velikost = parseInt(url.get("velikost"));
if(isNaN(velikost) || velikost < 3 || velikost > 10){ velikost = 4; }

var map = [];
var potezee = 0;
var sekunde = 0;
var timer = null;
var zagnano = false;
var ustavljeno = false;
var koncano = false;
var zgodovina = [];
var prazenX = velikost - 1;
var prazenY = velikost - 1;

var casElement = document.getElementById("time");
var potezeElement = document.getElementById("stpotez");
var mapElement = document.getElementById("map");

function ustvariResenoMapo(){
    var st = 1;
    map = [];
    for(var i=0;i<velikost;i++){
        map[i] = [];
        for(var j=0;j<velikost;j++){
            if(st === velikost * velikost){ map[i][j] = 0; }
            else{ map[i][j] = st; }
            st++;
        }
    }
}

function kopirajMapo(m){
    var kopija = [];
    for(var i=0;i<m.length;i++){ kopija[i] = m[i].slice(); }
    return kopija;
}

function najdiPrazno(){
    for(var i=0;i<velikost;i++){
        for(var j=0;j<velikost;j++){
            if(map[i][j] === 0){ prazenX = i; prazenY = j; return; }
        }
    }
}

function premesaj(){
    ustvariResenoMapo();
    najdiPrazno();
    var prejsnjaX = -1;
    var prejsnjaY = -1;
    var steviloPremikov = velikost * velikost * 30;
    for(var i=0;i<steviloPremikov;i++){
        var moznosti = [];
        if(prazenX > 0 && !(prazenX - 1 === prejsnjaX && prazenY === prejsnjaY)){ moznosti.push([prazenX - 1,prazenY]); }
        if(prazenX < velikost - 1 && !(prazenX + 1 === prejsnjaX && prazenY === prejsnjaY)){ moznosti.push([prazenX + 1,prazenY]); }
        if(prazenY > 0 && !(prazenX === prejsnjaX && prazenY - 1 === prejsnjaY)){ moznosti.push([prazenX,prazenY - 1]); }
        if(prazenY < velikost - 1 && !(prazenX === prejsnjaX && prazenY + 1 === prejsnjaY)){ moznosti.push([prazenX,prazenY + 1]); }
        var izbrana = moznosti[Math.floor(Math.random() * moznosti.length)];
        prejsnjaX = prazenX;
        prejsnjaY = prazenY;
        var x = izbrana[0];
        var y = izbrana[1];
        map[prazenX][prazenY] = map[x][y];
        map[x][y] = 0;
        prazenX = x;
        prazenY = y;
    }
}

function izpis(){
    mapElement.innerHTML = "";
    mapElement.style.gridTemplateColumns = "repeat(" + velikost + ", 1fr)";
    for(var i=0;i<velikost;i++){
        for(var j=0;j<velikost;j++){
            var gumb = document.createElement("button");
            gumb.className = "tile";
            gumb.textContent = map[i][j] === 0 ? "" : map[i][j];
            gumb.dataset.x = i;
            gumb.dataset.y = j;
            if(map[i][j] === 0){ gumb.classList.add("empty"); gumb.disabled = true; }
            else{
                gumb.style.fontSize = Math.max(12, Math.min(velikost <= 4 ? 30 : 24, 500 / velikost * 0.38)) + "px";
                gumb.addEventListener("click", function(){ premakni(parseInt(this.dataset.x), parseInt(this.dataset.y)); });
            }
            mapElement.appendChild(gumb);
        }
    }
    potezeElement.textContent = potezee;
    casElement.textContent = formatirajCas(sekunde);
    document.getElementById("undo-btn").disabled = zgodovina.length === 0 || ustavljeno || koncano;
}

function zacniCas(){
    if(zagnano || ustavljeno || koncano){ return; }
    zagnano = true;
    timer = setInterval(function(){ sekunde++; casElement.textContent = formatirajCas(sekunde); }, 1000);
}

function ustaviCas(){
    clearInterval(timer);
    timer = null;
}

function premakni(x,y){
    if(ustavljeno || koncano){ return; }
    if(Math.abs(x - prazenX) + Math.abs(y - prazenY) !== 1){ return; }
    zacniCas();
    zgodovina.push({ mapa: kopirajMapo(map), poteze: potezee, sekunde: sekunde });
    map[prazenX][prazenY] = map[x][y];
    map[x][y] = 0;
    prazenX = x;
    prazenY = y;
    potezee++;
    izpis();
    if(preveriZmago()){ zakljuciIgro(); }
}

function preveriZmago(){
    var st = 1;
    for(var i=0;i<velikost;i++){
        for(var j=0;j<velikost;j++){
            var pricakovano = st === velikost * velikost ? 0 : st;
            if(map[i][j] !== pricakovano){ return false; }
            st++;
        }
    }
    return true;
}

function zakljuciIgro(){
    koncano = true;
    ustaviCas();
    var rezultat = shraniZmago(velikost, sekunde, potezee);
    document.getElementById("final-stats").textContent = "Čas: " + formatirajCas(sekunde) + " | Poteze: " + potezee;
    var sporocilo = "";
    if(rezultat.newBestTime){ sporocilo += "Nov najboljši čas! "; }
    if(rezultat.newBestMoves){ sporocilo += "Novo najmanjše število potez!"; }
    document.getElementById("new-record").textContent = sporocilo;
    document.getElementById("win-screen").classList.remove("hidden");
    izpis();
}

function ponovnoZacni(){
    ustaviCas();
    sekunde = 0;
    potezee = 0;
    zgodovina = [];
    zagnano = false;
    ustavljeno = false;
    koncano = false;
    document.getElementById("pause-screen").classList.add("hidden");
    document.getElementById("win-screen").classList.add("hidden");
    premesaj();
    izpis();
    posodobiNajboljsiCas();
}

function razveljavi(){
    if(zgodovina.length === 0 || ustavljeno || koncano){ return; }
    var prejsnje = zgodovina.pop();
    map = kopirajMapo(prejsnje.mapa);
    potezee = prejsnje.poteze;
    sekunde = prejsnje.sekunde;
    najdiPrazno();
    izpis();
}

function preklopiPavzo(){
    if(koncano){ return; }
    ustavljeno = !ustavljeno;
    if(ustavljeno){
        ustaviCas();
        document.getElementById("pause-screen").classList.remove("hidden");
        document.getElementById("pause-btn").textContent = "▶ Nadaljuj";
    }else{
        document.getElementById("pause-screen").classList.add("hidden");
        document.getElementById("pause-btn").textContent = "⏸ Pause";
        if(zagnano){ timer = setInterval(function(){ sekunde++; casElement.textContent = formatirajCas(sekunde); }, 1000); }
    }
    izpis();
}

function namig(){
    if(ustavljeno || koncano){ return; }
    var kandidati = [];
    if(prazenX > 0){ kandidati.push([prazenX - 1,prazenY]); }
    if(prazenX < velikost - 1){ kandidati.push([prazenX + 1,prazenY]); }
    if(prazenY > 0){ kandidati.push([prazenX,prazenY - 1]); }
    if(prazenY < velikost - 1){ kandidati.push([prazenX,prazenY + 1]); }
    var izbrana = kandidati[Math.floor(Math.random() * kandidati.length)];
    var index = izbrana[0] * velikost + izbrana[1];
    var gumbi = mapElement.children;
    gumbi[index].classList.add("hint");
    setTimeout(function(){ if(gumbi[index]){ gumbi[index].classList.remove("hint"); } }, 1200);
}

function posodobiNajboljsiCas(){
    var podatki = dobiStatistiko(velikost);
    document.getElementById("best-time").textContent = formatirajCas(podatki.bestTime);
}

document.addEventListener("keydown", function(event){
    if(ustavljeno || koncano){ return; }
    var x = prazenX;
    var y = prazenY;
    if(event.key === "ArrowUp"){ x++; }
    else if(event.key === "ArrowDown"){ x--; }
    else if(event.key === "ArrowLeft"){ y++; }
    else if(event.key === "ArrowRight"){ y--; }
    else{ return; }
    event.preventDefault();
    if(x >= 0 && x < velikost && y >= 0 && y < velikost){ premakni(x,y); }
});

document.getElementById("level").textContent = "Velikost: " + velikost + " × " + velikost;
ponovnoZacni();

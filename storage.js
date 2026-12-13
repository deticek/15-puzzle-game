// Skupno shranjevanje rezultatov za vse strani igre.
var KLJUC_REKORDOV = "15puzzle_records_v1";

function preberiVseRekorde(){
    var podatki = localStorage.getItem(KLJUC_REKORDOV);
    if(podatki === null){
        return {};
    }
    try{
        return JSON.parse(podatki);
    }catch(error){
        return {};
    }
}

function dobiStatistiko(velikost){
    var vsi = preberiVseRekorde();
    var podatki = vsi[velikost];
    if(!podatki){
        return { bestTime: null, bestMoves: null, gamesPlayed: 0, gamesWon: 0 };
    }
    return podatki;
}

function shraniVseRekorde(podatki){
    localStorage.setItem(KLJUC_REKORDOV, JSON.stringify(podatki));
}

function shraniZmago(velikost, cas, poteze){
    var vsi = preberiVseRekorde();

    if(!vsi[velikost]){
        vsi[velikost] = { bestTime: null, bestMoves: null, gamesPlayed: 0, gamesWon: 0 };
    }

    var podatki = vsi[velikost];

    podatki.gamesPlayed++;
    podatki.gamesWon++;

    if(podatki.bestTime === null || cas < podatki.bestTime){
        podatki.bestTime = cas;
    }

    if(podatki.bestMoves === null || poteze < podatki.bestMoves){
        podatki.bestMoves = poteze;
    }

    shraniVseRekorde(vsi);

    return {
        newBestTime: podatki.bestTime === cas,
        newBestMoves: podatki.bestMoves === poteze
    };
}

function formatirajCas(sk){
    if(sk === null || sk === undefined){
        return "-";
    }
    var h = Math.floor(sk / 3600);
    var m = Math.floor((sk % 3600) / 60);
    var s = sk % 60;
    var rezultat = "";
    if(h > 0){ rezultat += h + ":"; }
    rezultat += (m < 10 && h > 0 ? "0" : "") + m + ":";
    rezultat += s < 10 ? "0" + s : s;
    return rezultat;
}

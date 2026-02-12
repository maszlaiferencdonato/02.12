function letrehoz() {
    //Lépések, amit követhet:
    //Az üres DIV megkeresése. Ebbe tesszük majd a listát
    let div = document.getElementById("DIV_generalt_lista");
    //Az <ol> elem (node) létrehozása
    let ol = document.createElement("ol");
    //Behelyezés a DIV-be
    div.appendChild(ol);

    //Jöhetnek az <li> elemek
    //Hány elem van? Olvassuk ki!
    let darabInput = document.getElementById("elemek_szam");
    let darab = parseInt(darabInput.value);

    //Egy listaelem létrehozása, utána az <ol> gyermekeként felvétel
    for (let i = 1; i <= darab; i++) 
    {
        let ujElem = document.createElement("li");
        ol.appendChild(ujElem);
    }
}

function szinez() {
    //nth-child() - hoz szükséges értékek beszerzése
    let hanySoronkent = document.getElementById("nth_n").value;
    let elsoKivalasztott = document.getElementById("nth_first").value;
    let szin = document.getElementById("szinek_listaja").value;
    //Lekérjük azokn az <li> elemeknek a kollekcióját, amelyekre igaz a szelektor
    //Végigmegyünk minden elemen és a listában megadott színűre állítjuk a backgroundColor-t
}

function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}


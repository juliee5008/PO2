function wyswietl_wybor(danePliku) {
    if(danePliku==null || danePliku.length<0){
        alert("Nie wczytano danych");
        return;
    }

    blok = document.getElementById("wczytane_display");

    const naglowki = Object.keys(danePliku[0]);
    
    if (naglowki == null || naglowki.length==0){
        blok.innerHTML = "BŁĄD: Nie wczytano żadnych nagłówków.";
        blok.hidden=false;
        return;
    }

    let opcje='';
    let znaleziono_liczby = false;

    for(const naglowek of naglowki){
        if (czy_kolumna_liczb(danePliku, naglowek)){
            znaleziono_liczby=true;
            opcje += `<option value=${naglowek}>${naglowek}</option>`;
            //TODO: OPCJA WYBORU POLA, KTOREGO NIE WYKRYTO AUTOMATYCZNIE JAKO LICZBOWE
        }
    }

    if (!znaleziono_liczby){
        alert("Nie rozpoznano w pliku żadnych danych liczbowych.");
        return;
    }

    blok.hidden=false;
    lista = document.getElementById("lista_wyboru");
    lista.innerHTML = opcje;

    /*
    let dane_do_analizy = [];
    let opt = "numer";

    for (const wiersz of danePliku){
        for (const [naglowek, wartosc] of Object.entries(wiersz)){
            if (naglowek==opt){
                dane_do_analizy.push(wartosc);
                break;
            }
        }
    }
    console.log(dane_do_analizy);
    */
}

function czy_liczba(wartosc){
    if (wartosc==null || wartosc == undefined || typeof wartosc == 'object'){
        return false;
    }
    if (typeof wartosc=='number'){ //dla json bo powinno wykryc
        return Number.isFinite(wartosc);  // odrzucamy nieskonczonosc i nan
    }

    if (typeof wartosc == 'string'){
        const tekst = wartosc.trim().replace(',', '.');
        if (tekst == ''){
            return false;
        }
        return Number.isFinite(Number(tekst));
    }
    return false;
}

function czy_kolumna_liczb(dane, kolumna){
    let niePusta = false;

    for (const wiersz of dane){
        const wartosc = wiersz[kolumna];

        if (wartosc==null || wartosc==undefined || (typeof wartosc == 'string' && wartosc.trim()=="")){
            continue; //pojedyncza pusta wartosc w kolumnie -> ok
        }

        if (!czy_liczba(wartosc)){
            return false;
        }
        niePusta = true;
    }
    return niePusta; // cala pusta kolumna
}

function statystyki(){ //szkic funkcji
    let wybrany = document.getElementById("input_wybor_naglowka").value.trim();
    
    if(!wybrany){
        alert("Wybierz pole.");
        return;
    }
    
    blok = document.getElementById("wczytane_display");
    blok.innerHTML += `<p>Wybrałeś: ${wybrany}</p>`;
}
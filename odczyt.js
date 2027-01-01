async function wczytaj(){  // czy to musi byc wywolywane onclick skoro async? idkidkdidk
    let plik = document.getElementById("dane").files[0];
    
    if (!plik){
        alert("Nie wybrano pliku.");
        return;
    }
    
    let typ = plik.name.split('.').pop();
    let tekst = await plik.text()

    globalThis.danePliku = null;

    if (typ=="csv"){
        try {  // papaparse sam powinien wykrywac delimiter i headers
            let wynik = Papa.parse(tekst, {header: true});

            globalThis.danePliku = wynik.data;
        }catch (error){
            alert("Wystąpił błąd."); //todo: czy wykryl delimiter
        }
    }else if (typ=="json"){
        try {
            let dane_raw = JSON.parse(tekst);  // nie działa dobrze gdy obiekty zagnieżdżone; wynik [object Object]
            globalThis.danePliku = dane_raw;
        } catch (error){
            alert("Nieprawidłowy format JSON.");
        }
    }else{
        alert("Nieznany typ pliku. Wgraj CSV lub JSON.")
        return;
    }

    wyswietl_wybor(danePliku);    
}
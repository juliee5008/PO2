async function wczytaj(){
    let plik = document.getElementById("dane").files[0];
    
    if (!plik){
        alert("Nie wybrano pliku.");
        return;
    }
    
    let typ = plik.name.split('.').pop();

    if (typ=="csv"){
        try {  // papaparse sam powinien wykrywac delimiter i headers
            Papa.parse(plik, {
                complete: function(results){
                    console.log(results);
                }
            }); 
        }catch (error){
            alert("Wystąpił błąd."); //todo: czy wykryl delimiter
        }
    }else if (typ=="json"){
        try {
            let tekst = await plik.text();
            let dane = JSON.parse(tekst);  // nie działa dobrze gdy obiekty zagnieżdżone; wynik [object Object]
            console.log(dane);

            let dane_csv = Papa.unparse(dane, {delimiter: ";",}); //zmiana json -> csv
            console.log(dane_csv);

        } catch (error){
            alert("Nieprawidłowy format JSON.");
        }
    }else{
        alert("Nieznany typ pliku. Wgraj CSV lub JSON.")
    }

    


    

    
    
}
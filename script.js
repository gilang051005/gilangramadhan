function tampilkanWaktu(){
    const waktu = new Date();
    document.getElementById("waktu").innerHTML =
        waktu.toLocaleTimeString();
}

setInterval(tampilkanWaktu,1000);

belanja = (hargaBarang) => {
    let total = 0

    for (let i = 1; i <= 3; i++) {
        hargaBarang = Number (prompt("harga barang :"))
        total += hargaBarang
    } 
    if (total > 100000){
        let diskon = total * 0.1
        let hargaSetelahDiskon = total - diskon

        console.log("nimonal harga : " + hargaSetelahDiskon)
    }
}
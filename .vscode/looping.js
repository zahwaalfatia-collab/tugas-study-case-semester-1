//for//
let saldo =0;
let bunga =0;
for (let i= 1; i <=12; i++ ) {
    saldo += 500000
    if (i % 2 == 0){
        saldo += 10000
    } if (i % 3 == 0) {
        bunga = saldo * 0.02;
        saldo += bunga;
    }

    console.log ("bulan ke-" + i + ":" + Ma1)
    console.log ("bunga bulan ke-" + i + ":")
}
let kroki = 0;
let poczatkowycelkrokow = 10000;
let krokirano = 3500;
let krokiwpoludnie = 2800;
let krokiwieczorem = 4000;

kroki += krokirano;
kroki += krokiwpoludnie;
kroki += krokiwieczorem;

let procentkrokow = (kroki / poczatkowycelkrokow) * 100;

if (kroki > poczatkowycelkrokow) {
    poczatkowycelkrokow *= 1.1;
}

console.log("kroki: " + kroki);
console.log("procent krokow: " + procentkrokow + "%");
console.log("cel: " + poczatkowycelkrokow);

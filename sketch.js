let posX, posY;
let sudut = 0;
let skala = 1;
let cermin = 1;        // 1 = normal, -1 = dicerminkan
let miring = false;
let tekan = {};        // tombol yang sedang ditahan

function setup() {
  createCanvas(min(windowWidth, 400), 300);
  posX = width / 2;
  posY = height / 2;

  // Baris 1: gerak
  buatTombol('W', 'w', 1, 0);
  buatTombol('A', 'a', 0, 1);
  buatTombol('S', 's', 1, 1);
  buatTombol('D', 'd', 2, 1);
  // Transformasi lain
  buatTombol('R', 'r', 0, 2);
  buatTombol('+', '+', 1, 2);
  buatTombol('-', '-', 2, 2);
  buatTombol('X', 'x', 0, 3);
  buatTombol('H', 'h', 1, 3);
  buatTombol('Reset', '0', 2, 3);
}

function buatTombol(label, kode, kolom, baris) {
  let b = createButton(label);
  let lebar = width / 3;
  b.position(kolom * lebar + 4, height + 8 + baris * 52);
  b.size(lebar - 8, 46);
  b.style('font-size', '20px');
  b.style('touch-action', 'none');
  b.style('user-select', 'none');
  b.style('-webkit-user-select', 'none');

  b.elt.addEventListener('pointerdown', () => aksiMulai(kode));
  b.elt.addEventListener('pointerup', () => aksiSelesai(kode));
  b.elt.addEventListener('pointerleave', () => aksiSelesai(kode));
  b.elt.addEventListener('pointercancel', () => aksiSelesai(kode));
}

function aksiMulai(k) {
  tekan[k] = true;
  if (k === 'x') cermin *= -1;
  if (k === 'h') miring = !miring;
  if (k === '0') {
    posX = width / 2;
    posY = height / 2;
    sudut = 0;
    skala = 1;
    cermin = 1;
    miring = false;
  }
}

function aksiSelesai(k) {
  tekan[k] = false;
}

// Keyboard (laptop/keyboard eksternal)
function ubahKode(k) {
  k = k.toLowerCase();
  return k === '=' ? '+' : k === '_' ? '-' : k;
}

function keyPressed() {
  aksiMulai(ubahKode(key));
}

function keyReleased() {
  aksiSelesai(ubahKode(key));
}

function draw() {
  background(200, 230, 255);

  // Translasi
  if (tekan['w']) posY -= 3;
  if (tekan['s']) posY += 3;
  if (tekan['a']) posX -= 3;
  if (tekan['d']) posX += 3;
  posX = constrain(posX, 0, width);
  posY = constrain(posY, 0, height);

  // Rotasi dan skala
  if (tekan['r']) sudut += 0.05;
  if (tekan['+']) skala += 0.02;
  if (tekan['-']) skala -= 0.02;
  skala = constrain(skala, 0.3, 3);

  push();
  translate(posX, posY);
  rotate(sudut);
  if (miring) shearX(0.4);
  scale(skala * cermin, skala);
  gambarPesawat();
  pop();

  fill(0);
  noStroke();
  textSize(14);
  text('Skala: ' + nf(skala, 1, 2) +
       '  Cermin: ' + (cermin === -1 ? 'Ya' : 'Tidak') +
       '  Miring: ' + (miring ? 'Ya' : 'Tidak'), 10, 20);
}

// Pesawat menghadap ke kanan, pusat di (0, 0)
function gambarPesawat() {
  stroke(40);
  strokeWeight(2);

  // Sayap
  fill(70, 110, 200);
  triangle(-10, -12, 20, -12, -20, -55);
  triangle(-10, 12, 20, 12, -20, 55);

  // Ekor
  triangle(-50, -10, -30, -10, -55, -30);
  triangle(-50, 10, -30, 10, -55, 30);

  // Badan
  fill(230);
  rect(-50, -12, 90, 24);

  // Hidung
  fill(220, 60, 60);
  triangle(40, -12, 40, 12, 65, 0);

  // Jendela
  fill(80, 200, 255);
  rect(20, -6, 12, 12);
}

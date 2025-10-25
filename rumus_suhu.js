// konversi_suhu.js
import chalk from "chalk";
import readlineSync from "readline-sync"; // buat input dari user

console.log(chalk.blue.bold("=== PROGRAM KONVERSI SUHU ===\n"));

console.log(chalk.cyan("Pilih jenis konversi:"));
console.log(chalk.cyan("1. Celcius ke Fahrenheit"));
console.log(chalk.cyan("2. Fahrenheit ke Celcius"));
console.log(chalk.cyan("3. Celcius ke Kelvin"));
console.log(chalk.cyan("4. Kelvin ke Celcius\n"));

// Input pilihan
const pilihan = readlineSync.question("Masukkan pilihan (1-4): ");

// Input suhu
const suhu = parseFloat(readlineSync.question("Masukkan nilai suhu: "));

let hasil = 0;
let keterangan = "";

switch (pilihan) {
  case "1":
    hasil = (suhu * 9) / 5 + 32;
    keterangan = `${suhu}°C = ${hasil.toFixed(2)}°F`;
    break;
  case "2":
    hasil = ((suhu - 32) * 5) / 9;
    keterangan = `${suhu}°F = ${hasil.toFixed(2)}°C`;
    break;
  case "3":
    hasil = suhu + 273.15;
    keterangan = `${suhu}°C = ${hasil.toFixed(2)}K`;
    break;
  case "4":
    hasil = suhu - 273.15;
    keterangan = `${suhu}K = ${hasil.toFixed(2)}°C`;
    break;
  default:
    console.log(chalk.red("Pilihan tidak valid!"));
    process.exit(1);
}

// Warna hasil: pink + biru ✨
console.log("\n" + chalk.hex("#FF69B4").bold("Hasil Konversi:"));
console.log(chalk.hex("#00BFFF").bold(keterangan));

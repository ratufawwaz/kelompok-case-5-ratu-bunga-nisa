import chalk from "chalk";

console.log(chalk.cyanBright.bold("\n=== RUMUS-RUMUS SUHU ===\n"));

console.log(chalk.magentaBright.bold("1. Celcius ke Fahrenheit"));
console.log(chalk.blue("   Rumus: ") + chalk.white("F = (C × 9/5) + 32\n"));

console.log(chalk.magentaBright.bold("2. Fahrenheit ke Celcius"));
console.log(chalk.blue("   Rumus: ") + chalk.white("C = (F - 32) × 5/9\n"));

console.log(chalk.magentaBright.bold("3. Celcius ke Kelvin"));
console.log(chalk.blue("   Rumus: ") + chalk.white("K = C + 273.15\n"));

console.log(chalk.magentaBright.bold("4. Kelvin ke Celcius"));
console.log(chalk.blue("   Rumus: ") + chalk.white("C = K - 273.15\n"));

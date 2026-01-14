"use strict";

// Petit script fun : sélectionne un cas de test aléatoire depuis le CSV et affiche une mini animation console.
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "script_test.csv");
const raw = fs.readFileSync(filePath, "utf8");
const lines = raw.trim().split(/\r?\n/);
const headers = lines.shift().split(",");

const cases = lines.map((line) => {
  // Respecte les virgules protégées par des guillemets simples (split basique OK pour ce fichier)
  const cells = line.match(/("(?:[^"]|"")*"|[^,]+)/g) || [];
  return headers.reduce((acc, header, idx) => {
    const cell = (cells[idx] || "").replace(/^"|"$/g, "").replace(/""/g, '"');
    acc[header] = cell;
    return acc;
  }, {});
});

if (!cases.length) {
  console.log("Aucun cas trouvé dans script_test.csv");
  process.exit(0);
}

const pick = () => cases[Math.floor(Math.random() * cases.length)];
const frames = ["◜", "◠", "◝", "◞", "◡", "◟"];
let ticks = 0;
const chosen = pick();

process.stdout.write("🎯 Sélection d'un cas de test...\n");
const timer = setInterval(() => {
  const frame = frames[ticks % frames.length];
  process.stdout.write(`\r${frame} ${chosen.ID} • ${chosen["Cas de test"]} • ${chosen.Priorité}`);
  ticks += 1;
  if (ticks > 30) {
    clearInterval(timer);
    process.stdout.write(
      `\r✨ Cas tiré au sort: ${chosen.ID} (${chosen["Cas de test"]}) — priorité ${chosen.Priorité}\n`
    );
    process.stdout.write(`   Étapes: ${chosen["Étapes"]}\n`);
    process.stdout.write(`   Résultat attendu: ${chosen["Résultat attendu"]}\n`);
  }
}, 50);

import fs from "fs";
let file = fs.readdirSync("/input")[0];
let data = fs.readFileSync("/input/" + file);
fs.writeFileSync("/output/" + file.slice(0, -2) + "out", data.map(b => b ^ 32 * ((b | 32) - 97 >>> 0 < 26)));

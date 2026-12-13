import fs from "fs";
import { generateImage } from "./utils/image";
import sharp from 'sharp';

const svgToPng = require("svg-to-png");



const i = 123;
const population = 1000124120;

const alive = generateImage(population,i,false);
const dead = generateImage(population,i, true);

const ALIVE = "./test/alive.png";
const DEAD = "./test/dead.png";


console.log("1")

const b0 = Buffer.from(alive);
const b1 = Buffer.from(dead);

const b00 = sharp(b0).png().toFile(ALIVE);
const b11 = sharp(b1).png().toFile(DEAD);


// fs.writeFileSync(ALIVE,alive);
// fs.writeFileSync(DEAD,dead);

console.log("2")
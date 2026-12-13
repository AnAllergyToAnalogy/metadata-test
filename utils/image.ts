import {generateBunkerPath} from "./bunkerPath.ts";
import fs from "fs";

const BASE = fs.readFileSync(__dirname+"/SVG-base.svg",{
    encoding: 'utf-8'
});
const FLAG = "%%BUNKERPATH%%";
const FLAG_MASK = "%%MASK%%";
const FLAG_OFFLINE = "%%OFFLINELABEL%%";


export function generateImage(population: number, seed: any, offline:boolean = false){
    
    let image = BASE; 
    const path = generateBunkerPath(population, seed);

    
    image = image.replace(FLAG, path);


    if(!offline){
        image = image.replace(FLAG_MASK,"");
        image = image.replace(FLAG_OFFLINE,"");
    }else{
        
        image = image.replace(FLAG_MASK,`mask="url(#offlineMask)"`);

        const offline = `<path
                    id="frame-path"
                    style="fill: none; stroke: red;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:4;stroke-dasharray:none"
                    d="M 100 250 L 500 250 L 500 350 L 100 350 z"

            />
            <text
                    x="300"
                    y="300"
                    style="font: 80px monospace; fill: red; background: white;   text-anchor: middle; dominant-baseline: central;"
            >
                OFFLINE
            </text>`;
        image = image.replace(FLAG_OFFLINE,offline);
    }

    return image;
}

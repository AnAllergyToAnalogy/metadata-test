export function generateBunkerPath(pop: number,seed: any){

    pop = Math.max(pop,10);

    let popMag =  Math.log10(pop);

    seed = fnv32a(seed);

    let last_rehash = seed;


    let pathString = "";
    function MoveTo(x: any,y: any){
        pathString += "M "+x+","+y+" ";
    }
    function LineTo(x: any,y: any){
        pathString += "L "+x+","+y+" ";
    }
    function Cap(){
        pathString += "z ";
    }

    function fnv32a(...args: any[]) {
        let str = JSON.stringify(arguments);
        let hval = 0x811c9dc5;
        for ( let i = 0; i < str.length; ++i )
        {
            hval ^= str.charCodeAt(i);
            hval += (hval << 1) + (hval << 4) + (hval << 7) + (hval << 8) + (hval << 24);
        }
        return hval >>> 0;
    }

    function random(){
        const limit = 1000000000;
        last_rehash = fnv32a(pop,last_rehash);
        return (last_rehash%limit)/limit;
    }



    function Rint(min: number,max: number){
        return min + Math.round(random() * (max - min));
    }
    function Chance(pr: number){
        return random() < pr;
    }

    const roomAttempts = Math.round( (3 *popMag /4)**2);
    const cellWidth = 30;
    const gridOffset = {
        x: 60,
        y: Rint(180,220)
    }
    const depth = 100;Rint(100,150)

    const gridSize = {
        x: 16,
        y: 12,
    };
    const grid: any[] = [];
    const rooms: any[] = [];
    let stairwell: number;
    let lowestY = 0;

    function X(pos: any,x: number){
        return gridOffset.x + pos.x * cellWidth + x
    }
    function Y(pos: any,y: number){
        return gridOffset.y + pos.y * cellWidth + y
    }



    const roomModels: {[key: string]: any} = {
        //width: height []
        "2": {
            "2": [
                (pos: any) =>{
                    MoveTo(X(pos,10),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,10),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 5));


                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 25));

                    MoveTo(X(pos,10),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,10),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,10),Y(pos,2* cellWidth - 25));

                    MoveTo(X(pos,45),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 40));

                },
                (pos: any) =>{
                    MoveTo(X(pos,10),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,10),Y(pos,2* cellWidth - 20));


                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 25));

                    MoveTo(X(pos,45),Y(pos,5));
                    LineTo(X(pos,45),Y(pos,10));
                    MoveTo(X(pos,35),Y(pos,5));
                    LineTo(X(pos,35),Y(pos,10));
                    MoveTo(X(pos,25),Y(pos,5));
                    LineTo(X(pos,25),Y(pos,10));
                    MoveTo(X(pos,15),Y(pos,5));
                    LineTo(X(pos,15),Y(pos,10));

                    MoveTo(X(pos,30),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 25));

                    MoveTo(X(pos,35),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 5));

                },
                (pos: any) =>{

                    MoveTo(X(pos,45),Y(pos,5));
                    LineTo(X(pos,45),Y(pos,cellWidth*2 - 10));
                    MoveTo(X(pos,35),Y(pos,5));
                    LineTo(X(pos,35),Y(pos,10));
                    MoveTo(X(pos,25),Y(pos,5));
                    LineTo(X(pos,25),Y(pos,10));
                    MoveTo(X(pos,15),Y(pos,5));
                    LineTo(X(pos,15),Y(pos,10));


                    MoveTo(X(pos,10),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,10),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,50),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,50),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 15));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 15));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 10));


                },
                (pos: any) =>{
                    MoveTo(X(pos,20),Y(pos, 15));
                    LineTo(X(pos,50),Y(pos, 15));

                    MoveTo(X(pos,25),Y(pos, 5));
                    LineTo(X(pos,25),Y(pos, 15))
                    MoveTo(X(pos,45),Y(pos, 5));
                    LineTo(X(pos,45),Y(pos, 15));


                    MoveTo(X(pos,20),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 10));
                    MoveTo(X(pos,25),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 10));

                    MoveTo(X(pos,5),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,2*cellWidth-5),Y(pos,2* cellWidth-5));

                    MoveTo(X(pos,20),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 20));


                },
                (pos: any) =>{
                    MoveTo(X(pos,10),Y(pos, 15));
                    LineTo(X(pos,50),Y(pos, 15));

                    MoveTo(X(pos,15),Y(pos, 5));
                    LineTo(X(pos,15),Y(pos, 15))
                    MoveTo(X(pos,45),Y(pos, 5));
                    LineTo(X(pos,45),Y(pos, 15));


                    MoveTo(X(pos,10),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,10),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 5));


                    MoveTo(X(pos,20),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,30),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 5));




                },

                (pos: any) =>{


                    MoveTo(X(pos,17),Y(pos, 5));
                    LineTo(X(pos,17),Y(pos, 10))
                    MoveTo(X(pos,27),Y(pos, 10))
                    MoveTo(X(pos,27),Y(pos, 10))
                    LineTo(X(pos,27),Y(pos, 5))

                    MoveTo(X(pos,15),Y(pos, 10))
                    LineTo(X(pos,30),Y(pos, 10))


                    MoveTo(X(pos,17),Y(pos, 5));
                    LineTo(X(pos,17),Y(pos, 10))
                    MoveTo(X(pos,27),Y(pos, 10))
                    LineTo(X(pos,27),Y(pos, 5))

                    MoveTo(X(pos,35),Y(pos, 10))
                    LineTo(X(pos,45),Y(pos, 10))

                    MoveTo(X(pos,38),Y(pos, 5));
                    LineTo(X(pos,38),Y(pos, 10))
                    MoveTo(X(pos,42),Y(pos, 5));
                    LineTo(X(pos,42),Y(pos, 10))


                    MoveTo(X(pos,15),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 5))

                    MoveTo(X(pos,20),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 5));

                    MoveTo(X(pos,30),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,30),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 5))


                    MoveTo(X(pos,15),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,15),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 15))
                    LineTo(X(pos,15),Y(pos, 2* cellWidth - 15));

                    MoveTo(X(pos,20),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,25),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 15));



                    MoveTo(X(pos,40),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,40),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,45),Y(pos, 2* cellWidth - 10))
                    LineTo(X(pos,45),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,40),Y(pos, 2* cellWidth - 5));




                },
            ]
        },
        "3":{
            "2": [

                (pos: any) =>{
                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 5));
                    MoveTo(X(pos,20),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 20));

                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 5));
                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 15));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 15));


                    MoveTo(X(pos,75),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,85),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,85),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,75),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,80),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,80),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 35));
                },
                (pos: any) =>{
                    MoveTo(X(pos,15),Y(pos, 5));
                    LineTo(X(pos,15),Y(pos, 10));
                    LineTo(X(pos,35),Y(pos, 10));
                    LineTo(X(pos,35),Y(pos, 5));
                    MoveTo(X(pos,20),Y(pos, 5));
                    LineTo(X(pos,20),Y(pos, 10));

                    MoveTo(X(pos,30),Y(pos, 10));
                    LineTo(X(pos,30),Y(pos, 20));

                    MoveTo(X(pos,60),Y(pos, 5));
                    LineTo(X(pos,60),Y(pos, 20));

                    MoveTo(X(pos,25),Y(pos, 20));
                    LineTo(X(pos,25),Y(pos, 30));
                    LineTo(X(pos,65),Y(pos, 30));
                    LineTo(X(pos,65),Y(pos, 20));
                    LineTo(X(pos,25),Y(pos, 20));

                    MoveTo(X(pos,20),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,40),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,40),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos, 2* cellWidth - 5));


                    MoveTo(X(pos,60),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,60),Y(pos, 2* cellWidth - 20));

                    MoveTo(X(pos,60),Y(pos, 2* cellWidth - 10));
                    LineTo(X(pos,60),Y(pos, 2* cellWidth - 10));
                    LineTo(X(pos,70),Y(pos, 2* cellWidth - 10));
                    LineTo(X(pos,70),Y(pos, 2* cellWidth - 5));
                    LineTo(X(pos,60),Y(pos, 2* cellWidth - 5));

                    MoveTo(X(pos,60),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,60),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,70),Y(pos, 2* cellWidth - 15));
                    LineTo(X(pos,70),Y(pos, 2* cellWidth - 10));
                    LineTo(X(pos,60),Y(pos, 2* cellWidth - 10));


                },
                (pos: any) =>{
                    MoveTo(X(pos,75),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,80),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,80),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 35));


                    MoveTo(X(pos,75),Y(pos,2* cellWidth - 37));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 37));

                    MoveTo(X(pos,55),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 35));

                    MoveTo(X(pos,35),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 35));

                    MoveTo(X(pos,25),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 35));



                    MoveTo(X(pos,25),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,50),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,50),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 5));
                },
                (pos: any) =>{
                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 45));
                    MoveTo(X(pos,30),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 42));

                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 10));
                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 20));
                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 25));
                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 35));
                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 40));


                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 45));
                    MoveTo(X(pos,55),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 42));
                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 10));
                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 20));
                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 25));
                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 35));
                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 40));

                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 45));
                    MoveTo(X(pos,75),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 42));
                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 10));
                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 20));
                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 25));
                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 35));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 35));
                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 40));

                }

            ],
            "3": [

                (pos: any) =>{
                    MoveTo(X(pos,30),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,25),Y(pos,2* cellWidth - 12));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 12));

                    MoveTo(X(pos,20),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 5));


                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 12));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 12));

                    MoveTo(X(pos,65),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,70),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,70),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 5));



                    MoveTo(X(pos,30),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 25));

                    MoveTo(X(pos,25),Y(pos,2* cellWidth - 32));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 32));

                    MoveTo(X(pos,20),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 25));


                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 12));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 12));

                    MoveTo(X(pos,65),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,70),Y(pos,2* cellWidth - 40));
                    LineTo(X(pos,70),Y(pos,2* cellWidth - 25));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 25));




                    MoveTo(X(pos,15),Y( pos,3* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos,3* cellWidth - 15));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 15));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 5));
                    MoveTo(X(pos,30),Y( pos,3* cellWidth - 10));
                    LineTo(X(pos,35),Y( pos,3* cellWidth - 10));
                    LineTo(X(pos,35),Y( pos,3* cellWidth - 5));

                    MoveTo(X(pos,50),Y( pos,3* cellWidth - 5));
                    LineTo(X(pos,50),Y( pos,3* cellWidth - 10));
                    LineTo(X(pos,55),Y( pos,3* cellWidth - 10));
                    LineTo(X(pos,55),Y( pos,3* cellWidth - 5));

                    MoveTo(X(pos,60),Y( pos,3* cellWidth - 5));
                    LineTo(X(pos,60),Y( pos,3* cellWidth - 10));
                    LineTo(X(pos,65),Y( pos,3* cellWidth - 10));
                    LineTo(X(pos,65),Y( pos,3* cellWidth - 5));
                },
                (pos: any) =>{
                    MoveTo(X(pos,15),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,3* cellWidth - 25));
                    LineTo(X(pos,20),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,35),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,40),Y(pos,3* cellWidth - 25));
                    LineTo(X(pos,40),Y(pos,3* cellWidth - 5));


                    MoveTo(X(pos,25),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,25),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 5));


                    MoveTo(X(pos,45),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,45),Y(pos,3* cellWidth - 25));
                    LineTo(X(pos,50),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,65),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 25));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 5));


                    MoveTo(X(pos,65),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,65),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 5));




                    MoveTo(X(pos,21),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,21),Y(pos,3* cellWidth - 60));

                    MoveTo(X(pos,26),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,26),Y(pos,3* cellWidth - 60));


                    MoveTo(X(pos,15),Y(pos,3* cellWidth - 60));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 60));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,15),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,15),Y(pos,3* cellWidth - 60));


                    MoveTo(X(pos,5),Y(pos,3* cellWidth - 65));
                    LineTo(X(pos,15),Y(pos,3* cellWidth - 65));

                    MoveTo(X(pos,5), Y(pos,3* cellWidth - 70));
                    LineTo(X(pos,15),Y(pos,3* cellWidth - 70));


                    MoveTo(X(pos,21),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,21),Y(pos,5));

                    MoveTo(X(pos,26),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,26),Y(pos,5));




                    MoveTo(X(pos,65),Y(pos,3* cellWidth - 60));
                    LineTo(X(pos,60),Y(pos,3* cellWidth - 60));
                    LineTo(X(pos,60),Y(pos,3* cellWidth - 65));
                    LineTo(X(pos,65),Y(pos,3* cellWidth - 65));
                    LineTo(X(pos,65),Y(pos,3* cellWidth - 60));

                    MoveTo(X(pos,65),Y(pos,3* cellWidth - 70));
                    LineTo(X(pos,60),Y(pos,3* cellWidth - 70));
                    LineTo(X(pos,60),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,65),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,65),Y(pos,3* cellWidth - 70));

                    MoveTo(X(pos,75),Y(pos,3* cellWidth - 60));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 60));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 65));
                    LineTo(X(pos,75),Y(pos,3* cellWidth - 65));
                    LineTo(X(pos,75),Y(pos,3* cellWidth - 60));

                    MoveTo(X(pos,75),Y(pos,3* cellWidth - 70));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 70));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,75),Y(pos,3* cellWidth - 75));
                    LineTo(X(pos,75),Y(pos,3* cellWidth - 70));



                },
                (pos: any) =>{
                    MoveTo(X(pos,20),Y(pos,3* cellWidth - 10));
                    LineTo(X(pos,20),Y(pos,3* cellWidth - 20));

                    MoveTo(X(pos,15),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,3* cellWidth - 25));
                    LineTo(X(pos,20),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,25),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 25));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 5));

                    MoveTo(X(pos,15),Y(pos,15));
                    LineTo(X(pos,15),Y(pos,25));
                    LineTo(X(pos,20),Y(pos,30));
                    LineTo(X(pos,25),Y(pos,30));
                    LineTo(X(pos,30),Y(pos,25));
                    LineTo(X(pos,30),Y(pos,15));

                    MoveTo(X(pos,21),Y(pos,30));
                    LineTo(X(pos,21),Y(pos,3* cellWidth - 30));
                    MoveTo(X(pos,24),Y(pos,30));
                    LineTo(X(pos,24),Y(pos,3* cellWidth - 30));

                    MoveTo(X(pos,10),Y(pos,5));
                    LineTo(X(pos,10),Y(pos,15));
                    LineTo(X(pos,35),Y(pos,15));
                    LineTo(X(pos,35),Y(pos,5));


                    MoveTo(X(pos,50),Y(pos,5));
                    LineTo(X(pos,50),Y(pos,15));
                    LineTo(X(pos,85),Y(pos,15));
                    MoveTo(X(pos,50),Y(pos,5));


                    MoveTo(X(pos,10),Y(pos,10));
                    LineTo(X(pos,10),Y(pos,20));
                    LineTo(X(pos,20),Y(pos,20));
                    LineTo(X(pos,20),Y(pos,10));
                    LineTo(X(pos,10),Y(pos,10));

                    MoveTo(X(pos,65),Y(pos,25));
                    LineTo(X(pos,65),Y(pos,30));
                    LineTo(X(pos,60),Y(pos,30));
                    LineTo(X(pos,60),Y(pos,25));
                    LineTo(X(pos,65),Y(pos,25));

                    MoveTo(X(pos,65),Y(pos,35));
                    LineTo(X(pos,65),Y(pos,40));
                    LineTo(X(pos,60),Y(pos,40));
                    LineTo(X(pos,60),Y(pos,35));
                    LineTo(X(pos,65),Y(pos,35));

                    MoveTo(X(pos,75),Y(pos,25));
                    LineTo(X(pos,75),Y(pos,30));
                    LineTo(X(pos,70),Y(pos,30));
                    LineTo(X(pos,70),Y(pos,25));
                    LineTo(X(pos,75),Y(pos,25));

                    MoveTo(X(pos,75),Y(pos,35));
                    LineTo(X(pos,75),Y(pos,40));
                    LineTo(X(pos,70),Y(pos,40));
                    LineTo(X(pos,70),Y(pos,35));
                    LineTo(X(pos,75),Y(pos,35));


                    MoveTo(X(pos,77),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,77),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 30));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 5));

                    MoveTo(X(pos,60),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,60),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,70),Y(pos,3* cellWidth - 5));

                    MoveTo(X(pos,30),Y(pos,3* cellWidth - 5));
                    LineTo(X(pos,30),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,40),Y(pos,3* cellWidth - 20));
                    LineTo(X(pos,40),Y(pos,3* cellWidth - 5));
                }
            ],
        },
        "4":{
            "2": [

                (pos: any) =>{
                    MoveTo(X(pos,15),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,100),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,105),Y(pos,2* cellWidth - 5));


                    MoveTo(X(pos,25),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,25),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,30),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,30),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,35),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,35),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,40),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,40),Y(pos,2* cellWidth - 15));

                    MoveTo(X(pos,45),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,45),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,50),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,50),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,55),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,60),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 15));

                    MoveTo(X(pos,65),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,70),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,70),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,75),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,75),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,80),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,80),Y(pos,2* cellWidth - 15));

                    MoveTo(X(pos,85),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,85),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,90),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,90),Y(pos,2* cellWidth - 15));
                    MoveTo(X(pos,95),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,95),Y(pos,2* cellWidth - 15));


                    MoveTo(X(pos,90),Y(pos,5));
                    LineTo(X(pos,90),Y(pos,15));
                    LineTo(X(pos,95),Y(pos,20));
                    LineTo(X(pos,85),Y(pos,20));
                    LineTo(X(pos,90),Y(pos,15));


                    MoveTo(X(pos,70),Y(pos,5));
                    LineTo(X(pos,70),Y(pos,15));
                    LineTo(X(pos,75),Y(pos,20));
                    LineTo(X(pos,65),Y(pos,20));
                    LineTo(X(pos,70),Y(pos,15));


                    MoveTo(X(pos,50),Y(pos,5));
                    LineTo(X(pos,50),Y(pos,15));
                    LineTo(X(pos,55),Y(pos,20));
                    LineTo(X(pos,45),Y(pos,20));
                    LineTo(X(pos,50),Y(pos,15));

                    MoveTo(X(pos,30),Y(pos,5));
                    LineTo(X(pos,30),Y(pos,15));
                    LineTo(X(pos,35),Y(pos,20));
                    LineTo(X(pos,25),Y(pos,20));
                    LineTo(X(pos,30),Y(pos,15));



                },
                (pos: any) =>{
                    MoveTo(X(pos,10),Y(pos,2* cellWidth - 5));
                    LineTo(X(pos,15),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,60),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,65),Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,20),Y(pos,2* cellWidth - 10));
                    LineTo(X(pos,20),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,55),Y(pos,2* cellWidth - 10));

                    MoveTo(X(pos,10),Y(pos,5));
                    LineTo(X(pos,15),Y(pos,10));
                    LineTo(X(pos,60),Y(pos,10));
                    LineTo(X(pos,65),Y(pos,5));

                    MoveTo(X(pos,25),Y(pos,10));
                    LineTo(X(pos,25),Y(pos,20));
                    LineTo(X(pos,30),Y(pos,20));
                    LineTo(X(pos,30),Y(pos,10));

                    MoveTo(X(pos,35),Y(pos,10));
                    LineTo(X(pos,35),Y(pos,20));
                    LineTo(X(pos,40),Y(pos,20));
                    LineTo(X(pos,40),Y(pos,10));

                    MoveTo(X(pos,45),Y(pos,10));
                    LineTo(X(pos,45),Y(pos,20));
                    LineTo(X(pos,50),Y(pos,20));
                    LineTo(X(pos,50),Y(pos,10));


                    MoveTo(X(pos,75),Y(pos,15));
                    LineTo(X(pos,75),Y(pos,20));
                    LineTo(X(pos,105),Y(pos,20));
                    LineTo(X(pos,105),Y(pos,15));
                    LineTo(X(pos,75),Y(pos,15));

                    MoveTo(X(pos,75),Y(pos,10));
                    LineTo(X(pos,75),Y(pos,15));
                    LineTo(X(pos,80),Y(pos,15));
                    LineTo(X(pos,80),Y(pos,10));
                    LineTo(X(pos,75),Y(pos,10));

                    MoveTo(X(pos,85),Y(pos,10));
                    LineTo(X(pos,85),Y(pos,15));
                    LineTo(X(pos,90),Y(pos,15));
                    LineTo(X(pos,90),Y(pos,10));
                    LineTo(X(pos,85),Y(pos,10));

                    MoveTo(X(pos,75), Y(pos,25));
                    LineTo(X(pos,75), Y(pos,30));
                    LineTo(X(pos,105),Y(pos,30));
                    LineTo(X(pos,105),Y(pos,25));
                    LineTo(X(pos,75), Y(pos,25));



                    MoveTo(X(pos,115), Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,110), Y(pos,2* cellWidth - 20));
                    LineTo(X(pos,107), Y(pos,2* cellWidth - 17));
                    LineTo(X(pos,107), Y(pos,2* cellWidth - 5));

                    MoveTo(X(pos,115), Y(pos,2* cellWidth - 20));


                }

            ],
            "3": [
                (pos: any) =>{
                    MoveTo(X(pos,25), Y(pos, 5));
                    LineTo(X(pos,25), Y(pos,20));

                    MoveTo(X(pos,60), Y(pos, 5));
                    LineTo(X(pos,60), Y(pos,20));

                    MoveTo(X(pos,95), Y(pos, 5));
                    LineTo(X(pos,95), Y(pos,20));

                    MoveTo(X(pos,15), Y(pos,cellWidth - 5));
                    LineTo(X(pos,20), Y(pos,cellWidth - 10));
                    LineTo(X(pos,100),Y(pos,cellWidth - 10));
                    LineTo(X(pos,105),Y(pos,cellWidth - 5));
                    LineTo(X(pos,100),Y(pos,cellWidth - 0));
                    LineTo(X(pos,20), Y(pos,cellWidth - 0));
                    LineTo(X(pos,15), Y(pos,cellWidth - 5));

                    MoveTo(X(pos,30), Y(pos,3 * cellWidth - 5));
                    LineTo(X(pos,30), Y(pos,3 * cellWidth - 35));

                    MoveTo(X(pos,20), Y(pos,3 * cellWidth - 5));
                    LineTo(X(pos,20), Y(pos,3 * cellWidth - 10));
                    LineTo(X(pos,50),Y(pos,3 * cellWidth - 10));
                    LineTo(X(pos,50),Y(pos,3 * cellWidth - 5));

                    MoveTo(X(pos,20), Y(pos,3 * cellWidth - 15));
                    LineTo(X(pos,20), Y(pos,3 * cellWidth - 20));
                    LineTo(X(pos,50),Y(pos, 3 * cellWidth - 20));
                    LineTo(X(pos,50),Y(pos, 3 * cellWidth - 15));
                    LineTo(X(pos,20), Y(pos,3 * cellWidth - 15));

                    MoveTo(X(pos,20), Y(pos,3 * cellWidth - 25));
                    LineTo(X(pos,20), Y(pos,3 * cellWidth - 30));
                    LineTo(X(pos,50),Y(pos, 3 * cellWidth - 30));
                    LineTo(X(pos,50),Y(pos, 3 * cellWidth - 25));
                    LineTo(X(pos,20), Y(pos,3 * cellWidth - 25));

                    MoveTo(X(pos,20), Y(pos,3 * cellWidth - 35));
                    LineTo(X(pos,20), Y(pos,3 * cellWidth - 40));
                    LineTo(X(pos,50),Y(pos, 3 * cellWidth - 40));
                    LineTo(X(pos,50),Y(pos, 3 * cellWidth - 35));
                    LineTo(X(pos,20), Y(pos,3 * cellWidth - 35));


                    MoveTo(X(pos,75), Y(pos,3 * cellWidth - 5));
                    LineTo(X(pos,75), Y(pos,3 * cellWidth - 25));

                    MoveTo(X(pos,70), Y(pos,3 * cellWidth - 5));
                    LineTo(X(pos,70), Y(pos,3 * cellWidth - 25));
                    LineTo(X(pos,90),Y(pos,3 * cellWidth - 25));
                    LineTo(X(pos,95),Y(pos,3 * cellWidth - 5));

                },
                (pos: any) =>{

                    MoveTo(X(pos,15), Y(pos,3*cellWidth - 5));
                    LineTo(X(pos,15), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,30), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,30), Y(pos,3*cellWidth - 5));

                    MoveTo(X(pos,45), Y(pos,3*cellWidth - 5));
                    LineTo(X(pos,45), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,60), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,60), Y(pos,3*cellWidth - 5));

                    MoveTo(X(pos,75), Y(pos,3*cellWidth - 5));
                    LineTo(X(pos,75), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,85), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,85), Y(pos,3*cellWidth - 5));



                    MoveTo(X(pos,18), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,18), Y(pos,3*cellWidth - 28));
                    LineTo(X(pos,29), Y(pos,3*cellWidth - 37));
                    LineTo(X(pos,29), Y(pos,3*cellWidth - 80));

                    MoveTo(X(pos,27), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,27), Y(pos,3*cellWidth - 25));
                    LineTo(X(pos,33), Y(pos,3*cellWidth - 30));
                    LineTo(X(pos,42), Y(pos,3*cellWidth - 30));
                    LineTo(X(pos,48), Y(pos,3*cellWidth - 25));
                    LineTo(X(pos,48), Y(pos,3*cellWidth - 10));

                    MoveTo(X(pos,57), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,57), Y(pos,3*cellWidth - 25));
                    LineTo(X(pos,63), Y(pos,3*cellWidth - 30));
                    LineTo(X(pos,72), Y(pos,3*cellWidth - 30));
                    LineTo(X(pos,78), Y(pos,3*cellWidth - 25));
                    LineTo(X(pos,78), Y(pos,3*cellWidth - 10));

                    MoveTo(X(pos,83), Y(pos,3*cellWidth - 10));
                    LineTo(X(pos,83), Y(pos,3*cellWidth - 27));
                    LineTo(X(pos,75), Y(pos,3*cellWidth - 34));
                    LineTo(X(pos,60), Y(pos,3*cellWidth - 34));
                    LineTo(X(pos,57), Y(pos,3*cellWidth - 32));

                    LineTo(X(pos,53), Y(pos,3*cellWidth - 32));
                    LineTo(X(pos,46), Y(pos,3*cellWidth - 37));
                    LineTo(X(pos,46), Y(pos,3*cellWidth - 44));
                    MoveTo(X(pos,46), Y(pos,3*cellWidth - 50));
                    LineTo(X(pos,46), Y(pos,3*cellWidth - 80));

                    MoveTo(X(pos,50), Y(pos,5));
                    LineTo(X(pos,50), Y(pos,10));
                    LineTo(X(pos,25), Y(pos,10));
                    LineTo(X(pos,25), Y(pos,5));

                    MoveTo(X(pos,46), Y(pos,25));
                    LineTo(X(pos,46), Y(pos,30));
                    LineTo(X(pos,50), Y(pos,30));
                    LineTo(X(pos,50), Y(pos,25));
                    LineTo(X(pos,46), Y(pos,25));

                    MoveTo(X(pos,35), Y(pos,40));
                    LineTo(X(pos,35), Y(pos,45));
                    LineTo(X(pos,50), Y(pos,45));
                    LineTo(X(pos,50), Y(pos,40));
                    LineTo(X(pos,35), Y(pos,40));




                    MoveTo(X(pos,75), Y(pos,5));
                    LineTo(X(pos,75), Y(pos,10));
                    LineTo(X(pos,100), Y(pos,10));
                    LineTo(X(pos,100), Y(pos,5));

                    MoveTo(X(pos,115), Y(pos,20));
                    LineTo(X(pos,115), Y(pos,45));
                    LineTo(X(pos,110), Y(pos,45));
                    LineTo(X(pos,110), Y(pos,20));
                    LineTo(X(pos,115), Y(pos,20));

                    MoveTo(X(pos,97), Y(pos,10));
                    LineTo(X(pos,97), Y(pos,14));
                    LineTo(X(pos,106), Y(pos,23));
                    LineTo(X(pos,110), Y(pos,23));

                    MoveTo(X(pos,110), Y(pos,42));
                    LineTo(X(pos,100), Y(pos,42));
                    LineTo(X(pos,77), Y(pos,20));
                    LineTo(X(pos,77), Y(pos,10));

                    MoveTo(X(pos,27), Y(pos,3*cellWidth - 10));
                },


            ],
            "4": [

                (pos: any) =>{

                    MoveTo(X(pos,4 * cellWidth - 80), Y(pos,5 ));
                    LineTo(X(pos,4 * cellWidth - 80), Y(pos, 15));
                    LineTo(X(pos,4 * cellWidth - 5), Y(pos, 15));


                    MoveTo(X(pos,4 * cellWidth - 50), Y(pos, 15 ));
                    LineTo(X(pos,4 * cellWidth - 45), Y(pos, 20));
                    LineTo(X(pos,4 * cellWidth - 10),  Y(pos, 20));
                    LineTo(X(pos,4 * cellWidth - 5),  Y(pos, 15));

                    MoveTo(X(pos,15 ),  Y(pos, 5));
                    LineTo(X(pos,15 ),  Y(pos, 20));
                    LineTo(X(pos,5 ),  Y(pos, 20));

                    MoveTo(X(pos,5 ),  Y(pos, 25 ));
                    LineTo(X(pos,15 ), Y(pos, 25));
                    LineTo(X(pos,15 ), Y(pos, 40));
                    LineTo(X(pos,5 ),  Y(pos, 40));

                    MoveTo(X(pos,5 ),  Y(pos, 45 ));
                    LineTo(X(pos,15 ), Y(pos, 45));
                    LineTo(X(pos,15 ), Y(pos, 60));
                    LineTo(X(pos,5 ),  Y(pos, 60));

                    MoveTo(X(pos,15 ),  Y(pos, 32 ));
                    LineTo(X(pos,22 ),  Y(pos, 32 ));

                    MoveTo(X(pos,15 ),  Y(pos, 52 ));
                    LineTo(X(pos,22 ),  Y(pos, 52 ));

                    MoveTo(X(pos,15 ),  Y(pos, 12 ));
                    LineTo(X(pos,22 ),  Y(pos, 12 ));
                    LineTo(X(pos,22 ),  Y(pos, 65 ));
                    LineTo(X(pos,2 * cellWidth - 15 ),  Y(pos, 65 ));

                    MoveTo(X(pos,1.8 * cellWidth ), Y(pos,0.8 * cellWidth ));
                    LineTo(X(pos,2.2 * cellWidth ), Y(pos,0.8 * cellWidth ));
                    MoveTo(X(pos,1.8 * cellWidth ), Y(pos,1 * cellWidth ));
                    LineTo(X(pos,2.2 * cellWidth ), Y(pos,1 * cellWidth ));
                    MoveTo(X(pos,1.8 * cellWidth ), Y(pos,1.2 * cellWidth ));
                    LineTo(X(pos,2.2 * cellWidth ), Y(pos,1.2 * cellWidth ));

                    MoveTo(X(pos,2.9 * cellWidth ), Y(pos,2 * cellWidth ));
                    LineTo(X(pos,3.2 * cellWidth ), Y(pos,2 * cellWidth));
                    LineTo(X(pos,3.2 * cellWidth ), Y(pos,20));

                    MoveTo(X(pos,2.9 * cellWidth ),   Y(pos,2 * cellWidth + 5));
                    LineTo(X(pos,3.2 * cellWidth +5), Y(pos,2 * cellWidth + 5));
                    LineTo(X(pos,3.2 * cellWidth +5), Y(pos,20));

                    MoveTo(X(pos,2.5 * cellWidth ), Y(pos,1.6 * cellWidth ));
                    LineTo(X(pos,2.7 * cellWidth ), Y(pos,1.6 * cellWidth));
                    LineTo(X(pos,2.9 * cellWidth ), Y(pos,1.8 * cellWidth));
                    LineTo(X(pos,2.9 * cellWidth ), Y(pos,2.4 * cellWidth));
                    LineTo(X(pos,2.5 * cellWidth ), Y(pos,2.4 * cellWidth));

                    MoveTo(X(pos,1.5 * cellWidth ), Y(pos,1.8 * cellWidth ));
                    LineTo(X(pos,1.8 * cellWidth ), Y(pos,1.5 * cellWidth ));
                    LineTo(X(pos,2.5 * cellWidth ), Y(pos,1.5 * cellWidth));
                    LineTo(X(pos,2.5 * cellWidth ), Y(pos,2.5 * cellWidth));
                    LineTo(X(pos,1.5 * cellWidth ), Y(pos,2.5 * cellWidth));
                    LineTo(X(pos,1.5 * cellWidth ), Y(pos,1.8 * cellWidth));

                    MoveTo(X(pos,1.7 * cellWidth ), Y(pos,2.5 * cellWidth));
                    LineTo(X(pos,1.7 * cellWidth ), Y(pos,4 * cellWidth - 15));
                    MoveTo(X(pos,2.3 * cellWidth ), Y(pos,2.5 * cellWidth));
                    LineTo(X(pos,2.3 * cellWidth ), Y(pos,4 * cellWidth - 15));

                    MoveTo(X(pos,1.9 * cellWidth ), Y(pos,2.5 * cellWidth));
                    LineTo(X(pos,1.9 * cellWidth ), Y(pos,4 * cellWidth - 15));
                    MoveTo(X(pos,2 * cellWidth ), Y(pos,2.5 * cellWidth));
                    LineTo(X(pos,2 * cellWidth ), Y(pos,4 * cellWidth - 15));

                    MoveTo(X(pos,1.2 * cellWidth ), Y(pos,4 * cellWidth - 5));
                    LineTo(X(pos,1.5 * cellWidth ), Y(pos,4 * cellWidth - 15));
                    LineTo(X(pos,2.6 * cellWidth ), Y(pos,4 * cellWidth - 15));
                    LineTo(X(pos,2.6 * cellWidth ), Y(pos,4 * cellWidth - 5));

                }
            ],
        }

    }


    MoveTo(gridOffset.x - 100,gridOffset.y - depth);
    LineTo(gridOffset.x + gridSize.x*cellWidth + 100,gridOffset.y - depth);


    function drawRoom(size: any,pos: any){
        MoveTo(
            gridOffset.x + pos.x * cellWidth + 10,
            gridOffset.y + pos.y * cellWidth + 5,
        );

        LineTo(
            gridOffset.x + pos.x * cellWidth + size.width * cellWidth - 10,
            gridOffset.y + pos.y * cellWidth + 5,
        );

        LineTo(
            gridOffset.x + pos.x * cellWidth + size.width * cellWidth - 5,
            gridOffset.y + pos.y * cellWidth + 10,
        );

        LineTo(
            gridOffset.x + pos.x * cellWidth + size.width * cellWidth - 5,
            gridOffset.y + pos.y * cellWidth + size.height * cellWidth - 5
        );

        LineTo(
            gridOffset.x + pos.x * cellWidth + 5,
            gridOffset.y + pos.y * cellWidth + size.height * cellWidth - 5
        );

        LineTo(
            gridOffset.x + pos.x * cellWidth + 5,
            gridOffset.y + pos.y * cellWidth + 10,
        );
        LineTo(
            gridOffset.x + pos.x * cellWidth + 10,
            gridOffset.y + pos.y * cellWidth + 5,
        );

        let models = roomModels[size.width][size.height];
        let model = models[Rint(0,models.length - 1)];
        model(pos);

        Cap();


    }


    function registerRoom(size: any,pos: any){
        rooms.push({
            size,
            pos,
            connected: false
        });

        for(let i = 0; i < size.width; i++){
            let x = i + pos.x;
            for(let j = 0; j < size.height; j++){
                let y = j + pos.y;
                lowestY = Math.max(lowestY,y);
                grid[x][y] = rooms.length;

            }
        }



    }

    function connectRooms(){

        for(let i = 0; i < rooms.length; i++){
            let room = rooms[i];
            let startX, endX, corridorTop;
            if(room.pos.x < stairwell){
                startX = gridOffset.x + (room.pos.x + room.size.width) * cellWidth - 5;
                MoveTo(
                    startX,
                    gridOffset.y + (room.pos.y + room.size.height - 0.5) * cellWidth
                );
                for(let x = room.pos.x + room.size.width; x <= stairwell; x++){
                    if(grid[x][room.pos.y + room.size.height - 1] !== 0 && grid[x][room.pos.y + room.size.height - 1] !== i+1){
                        endX = gridOffset.x + (x) * cellWidth + 5;
                        corridorTop = gridOffset.y + (room.pos.y + room.size.height - 0.5) * cellWidth;
                        LineTo(
                            endX,
                            corridorTop
                        );
                        MoveTo(
                            endX,
                            gridOffset.y + (room.pos.y + room.size.height - 0.2) * cellWidth
                        );
                        LineTo(
                            startX,
                            gridOffset.y + (room.pos.y + room.size.height - 0.2) * cellWidth
                        );

                        for(let xx = startX + cellWidth/2; xx < endX; xx += cellWidth/2){
                            MoveTo(
                                xx,
                                corridorTop
                            );
                            LineTo(
                                xx,
                                corridorTop+2
                            );
                            LineTo(
                                xx+2,
                                corridorTop+2
                            );
                            LineTo(
                                xx+2,
                                corridorTop
                            );

                        }
                        break;
                    }
                }
            }else{
                startX = gridOffset.x + (room.pos.x) * cellWidth + 5;
                corridorTop = gridOffset.y + (room.pos.y + room.size.height - 0.5) * cellWidth;
                MoveTo(
                    startX,
                    corridorTop
                );
                for(let x = room.pos.x; x >= stairwell; x--){
                    if(grid[x][room.pos.y + room.size.height - 1] !== 0 && grid[x][room.pos.y + room.size.height - 1] !== i+1){
                        endX = gridOffset.x + (x + 1) * cellWidth - 5;

                        LineTo(
                            endX,
                            corridorTop
                        );

                        MoveTo(
                            endX,
                            gridOffset.y + (room.pos.y + room.size.height - 0.2) * cellWidth
                        );
                        LineTo(
                            startX,
                            gridOffset.y + (room.pos.y + room.size.height - 0.2) * cellWidth
                        );

                        for(let xx = startX - cellWidth/2; xx > endX; xx -= cellWidth/2){
                            MoveTo(
                                xx,
                                corridorTop
                            );
                            LineTo(
                                xx,
                                corridorTop+2
                            );
                            LineTo(
                                xx+2,
                                corridorTop+2
                            );
                            LineTo(
                                xx+2,
                                corridorTop
                            );

                        }
                        break;
                    }
                }
            }


            //Ladders
            if(room.pos.y + room.size.height < gridSize.y - 1){
                let x = room.pos.x + Rint(0,room.size.width - 1);
                if(grid[x][room.pos.y + room.size.height] !== 0){
                    MoveTo(
                        gridOffset.x + (x + 0.4) * cellWidth,
                        gridOffset.y + (room.pos.y + room.size.height) * cellWidth  - 5
                    );
                    LineTo(
                        gridOffset.x + (x + 0.4) * cellWidth,
                        gridOffset.y + (room.pos.y + room.size.height) * cellWidth  + 5
                    );
                    MoveTo(
                        gridOffset.x + (x + 0.6) * cellWidth,
                        gridOffset.y + (room.pos.y + room.size.height) * cellWidth  + 5
                    );
                    LineTo(
                        gridOffset.x + (x + 0.6) * cellWidth,
                        gridOffset.y + (room.pos.y + room.size.height) * cellWidth  - 5
                    );


                    MoveTo(
                        gridOffset.x + (x + 0.4) * cellWidth,
                        gridOffset.y + (room.pos.y + room.size.height) * cellWidth
                    );
                    LineTo(
                        gridOffset.x + (x + 0.6) * cellWidth,
                        gridOffset.y + (room.pos.y + room.size.height) * cellWidth
                    );


                }
            }

        }

        Cap();
    }

    function initGrid(){
        for(let x = 0; x < gridSize.x; x++){
            grid[x] = [];
            for(let y = 0; y < gridSize.y; y++){
                grid[x][y] = 0;
            }
        }
    }
    function populateGrid(){
        function selectRoom(){
            let width = Rint(2,4);
            return {
                width:  width,
                height: Rint(2,width)
            }
        }
        function selectPos(){
            return {
                x: Rint(0,gridSize.x - 1),
                y: Rint(0,gridSize.y - 1),
            }
        }
        function checkRoomAvailability(size: any,pos: any){
            for(let i = 0; i < size.width; i++){
                let x = pos.x + i;
                for(let j = 0; j < size.height; j++){
                    let y = pos.y + j;
                    if(x < gridSize.x && y < gridSize.y){
                        if(grid[x][y]){
                            return false;
                        }
                    }else{
                        return false;
                    }
                }
            }
            return true;
        }

        stairwell = Rint(0,gridSize.x - 1);

        for(let y = 0; y < gridSize.y; y++){
            grid[stairwell][y] = "stairs";
        }



        for(let i = 0; i < roomAttempts; i++){
            let size = selectRoom();
            let pos = selectPos();

            if(checkRoomAvailability(size,pos)){
                registerRoom(size,pos);
                drawRoom(size,pos);
            }
        }



        MoveTo(
            gridOffset.x + stairwell * cellWidth - 10,
            gridOffset.y - depth,
        );
        LineTo(
            gridOffset.x + stairwell * cellWidth + 5,
            gridOffset.y - depth - 15,
        );
        LineTo(
            gridOffset.x + (stairwell + 1) * cellWidth + 5,
            gridOffset.y - depth - 15,
        );
        LineTo(
            gridOffset.x + (stairwell + 1) * cellWidth + 5,
            gridOffset.y - depth,
        );


        MoveTo(
            gridOffset.x + stairwell * cellWidth + 5,
            gridOffset.y - depth,
        );
        LineTo(
            gridOffset.x + stairwell * cellWidth + 5,
            gridOffset.y + cellWidth * (lowestY + 1),
        );


        LineTo(
            gridOffset.x + (stairwell+1) * cellWidth - 5,
            gridOffset.y + cellWidth * (lowestY + 1),
        );

        LineTo(
            gridOffset.x + (stairwell+1) * cellWidth - 5,
            gridOffset.y - depth,
        );


        MoveTo(
            gridOffset.x + stairwell * cellWidth + 5,
            gridOffset.y - depth,
        );
        let j = lowestY;
        for(let y = gridOffset.y - depth; y <= gridOffset.y+ (lowestY + 1) * cellWidth; y += cellWidth){

            LineTo(
                gridOffset.x + (stairwell+1) * cellWidth - 6,
                y
            );
            if(y + 0.5 * cellWidth < gridOffset.y+ (lowestY + 1) * cellWidth){
                LineTo(
                    gridOffset.x + stairwell * cellWidth + 6,
                    y + 0.5 * cellWidth
                );
            }else{
                LineTo(
                    gridOffset.x + stairwell * cellWidth + 6,
                    y
                );
            }
        }

    }

    function drawOuterLayer(){
        let limits = [];
        let min = stairwell;
        let max = stairwell;
        let yMax = 0;

        for(let y = 0; y < gridSize.y; y++ ){
            limits[y] = {
                min: stairwell,
                max: stairwell,
            }
            for(let x = 0; x < gridSize.x; x++){
                if(grid[x][y] !== 0){
                    limits[y].min = Math.min(x,limits[y].min);
                    limits[y].max = Math.max(x,limits[y].max);
                    min = Math.min(min, x);
                    max = Math.max(max, x);
                    if(x !== stairwell){
                        yMax = y;
                    }
                }
            }
        }

        MoveTo(
            gridOffset.x + (limits[yMax].min + 0.5) * cellWidth,
            gridOffset.y + (yMax + 1.5) * cellWidth
        )
        LineTo(
            gridOffset.x + (limits[yMax].max + 1) * cellWidth,
            gridOffset.y + (yMax + 1.5) * cellWidth
        )
        LineTo(
            gridOffset.x + (limits[yMax].max + 1.5) * cellWidth,
            gridOffset.y + (yMax + .5) * cellWidth
        )


        let localMax = limits[yMax].max;
        let lowerYMax = yMax;
        for(let y = yMax - 1; y >= 0; y--){
            if(limits[y].max > localMax){
                localMax = limits[y].max;
                lowerYMax = y;
                LineTo(
                    gridOffset.x + (localMax + 1.5) * cellWidth,
                    gridOffset.y + (y+1.5) * cellWidth
                )
            }
            if(localMax === max) break;
        }

        MoveTo(
            gridOffset.x + (stairwell+1) * cellWidth,
            gridOffset.y - depth
        )

        LineTo(
            gridOffset.x + (stairwell+1) * cellWidth,
            gridOffset.y + (-1) * cellWidth
        )

        localMax = stairwell;
        for(let y = 0; y < lowerYMax; y++) {
            if (limits[y].max > localMax) {
                localMax = limits[y].max;

                LineTo(
                    gridOffset.x + (localMax + 1.5) * cellWidth,
                    gridOffset.y + (y) * cellWidth
                )

            }
        }
        if(lowerYMax >= 0 && lowerYMax !== yMax){
            LineTo(
                gridOffset.x + (localMax + 1.5) * cellWidth,
                gridOffset.y + (lowerYMax + 1.5) * cellWidth
            )
        }else{
            LineTo(
                gridOffset.x + (localMax + 1.5) * cellWidth,
                gridOffset.y + (yMax + .5) * cellWidth
            )
        }

        MoveTo(
            gridOffset.x + (stairwell + 0.5) * cellWidth,
            gridOffset.y + (yMax + 1.5) * cellWidth
        )
        LineTo(
            gridOffset.x + (limits[yMax].min + 0) * cellWidth,
            gridOffset.y + (yMax + 1.5) * cellWidth
        )

        LineTo(
            gridOffset.x + (limits[yMax].min - 0.5) * cellWidth,
            gridOffset.y + (yMax + 0.5) * cellWidth
        )

        let localMin = limits[yMax].min;
        lowerYMax = yMax;


        for(let y = yMax - 1; y >= 0; y--){
            if(limits[y].min < localMin){
                localMin = limits[y].min;
                lowerYMax = y;
                LineTo(
                    gridOffset.x + (localMin - 0.5) * cellWidth,
                    gridOffset.y + (y+1.5) * cellWidth
                )

            }
            if(localMin === min) break;
        }
        MoveTo(
            gridOffset.x + (stairwell) * cellWidth,
            gridOffset.y - depth
        )


        LineTo(
            gridOffset.x + (stairwell) * cellWidth,
            gridOffset.y + (-1) * cellWidth
        )
        localMin = stairwell;


        for(let y = 0; y < lowerYMax; y++) {
            if (limits[y].min < localMin) {
                localMin = limits[y].min;

                LineTo(
                    gridOffset.x + (localMin -.5) * cellWidth,
                    gridOffset.y + (y) * cellWidth
                )

            }
        }
        if(lowerYMax >= 0 && lowerYMax !== yMax){
            LineTo(
                gridOffset.x + (localMin -.5) * cellWidth,
                gridOffset.y + (lowerYMax + 1.5) * cellWidth
            )
        }else{
            LineTo(
                gridOffset.x + (localMin -.5) * cellWidth,
                gridOffset.y + (yMax + .5) * cellWidth
            )
        }


    }


    function drawSkyline(){


        let height_max = popMag * 8 + 20;

        function building(x: any){


            let width = Rint(5,20);

            if(Chance(1/(popMag+3))){
                return x + width;
            }

            if(Math.abs(Math.abs(x) - Math.abs(gridOffset.x + cellWidth * (stairwell))) >
                (Math.round(popMag**2) * 10)){
                return x + width;
            }

            let height = Rint(5,height_max);
            if(Chance(0.8)){
                height /= 2;
            }
            let r = Rint(0,100);

            if(
                (x < gridOffset.x + cellWidth * (stairwell - 0.5) &&
                    x + width < gridOffset.x + cellWidth * (stairwell - 0.5))
                ||
                (x > gridOffset.x + cellWidth * (stairwell+1.5))
            ) {


                if (r < 80) {

                    MoveTo(x, gridOffset.y - depth);
                    LineTo(x, gridOffset.y - depth - height);
                    LineTo(x + width, gridOffset.y - depth - height);
                    LineTo(x + width, gridOffset.y - depth);
                } else if (r < 90) {

                    MoveTo(x, gridOffset.y - depth);
                    LineTo(x, gridOffset.y - depth - height - 0);
                    LineTo(x + width, gridOffset.y - depth - height);
                    LineTo(x + width, gridOffset.y - depth);
                } else {
                    MoveTo(x, gridOffset.y - depth);
                    LineTo(x, gridOffset.y - depth - height);
                    LineTo(x + width, gridOffset.y - depth - height - 0);
                    LineTo(x + width, gridOffset.y - depth);
                }
            }
            return x + width;
        }

        let x = 25;
        while(x < 575){
            x = building(x);
        }

    }


    initGrid();

    populateGrid();

    connectRooms();
    drawOuterLayer();

    drawSkyline();

    // Finalise();
    return pathString;

}
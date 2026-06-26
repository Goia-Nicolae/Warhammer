//grid element

const grid =document.getElementById("grid");


/*
Cover map

Fixed map, poate il fac sa schimbe jucatorul

    Coordinates:

    x = 0 → 19
    y = 0 → 11
*/

function createCoverMap(){

    coverTiles.length = 0;

    const terrain = [

        // center ruin 

        {x:9,y:4},
        {x:10,y:4},

        {x:9,y:5},
        {x:10,y:5},

        {x:9,y:6},
        {x:10,y:6},

        // marine side 

        {x:4,y:8},
        {x:5,y:8},

        {x:4,y:9},
        {x:5,y:9},

        // necron side 

        {x:14,y:2},
        {x:15,y:2},

        {x:14,y:3},
        {x:15,y:3},

        // left wall 

        {x:7,y:2},
        {x:7,y:3},
        {x:7,y:4},

        // right wall 

        {x:12,y:7},
        {x:12,y:8},
        {x:12,y:9}
    ];

    terrain.forEach(tile => {coverTiles.push(tile);});
}

//Grid Creation

function createGrid(){
    grid.innerHTML = "";
    for(let y = 0;y < GRID_HEIGHT;y++){
        for(let x = 0;x < GRID_WIDTH;x++){
            const cell =document.createElement("div");
            cell.classList.add("cell");

            cell.dataset.x = x;

            cell.dataset.y = y;

            grid.appendChild(cell);
        }
    }
}

//Cell Lookup

function getCell(x,y)
{
    return document.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
}

//Clear Visuals

function clearBoardVisuals()
{
    document.querySelectorAll(".cell")
        .forEach(cell => {
            cell.textContent = "";

            cell.classList.remove(
                "cover",
                "move",
                "shoot",
                "selected",
                "melee",
                "marine",
                "necron"
            );
        });
}

//Terrain Rendering

function renderTerrain(){

    coverTiles.forEach(tile => {

        const cell =getCell(tile.x,tile.y);

        if(cell){

            cell.classList.add("cover");

            cell.textContent ="#";
        }
    });
}

//Unit Symbols placeholder

function getUnitSymbol(unit){

    switch(unit.name){

        case "Marine Squad":
            return "M";

        case "Primaris Captain":
            return "C";

        case "Necron Warriors":
            return "N";

        case "Warden":
            return "W";

        case "Scarab":
            return "S";

        default:
            return "#";
    }
}

//Unit Rendering

function renderUnits(){

    units.forEach(unit => {

        if(unit.count <= 0)
            return;

        const cell =getCell(unit.x,unit.y);

        if(!cell)
            return;

        cell.textContent =getUnitSymbol(unit);

        if(unit.faction ==="Marines"){

            cell.classList.add("marine");
        }
        else{
            cell.classList.add("necron");
        }

        if(gameState.selectedUnit &&gameState.selectedUnit.id ===unit.id){
            cell.classList.add("selected");
        }

        if(unit.engagedWith){
            cell.classList.add("melee");
        }
    });
}

//Full Board Render

function renderBoard(){

    clearBoardVisuals();

    renderTerrain();

    renderUnits();
}
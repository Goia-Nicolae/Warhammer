// Game Constants

const GRID_WIDTH = 20;

const GRID_HEIGHT = 12;

const PHASES = [

    "Movement",

    "Shooting",

    "Charge"
];

//Game State

const gameState = {

    turn: 1,

    phaseIndex: 0,

    currentFaction: "Marines",

    selectedUnit: null,

    battleEnded: false
};

//GLOBAL ARRAYS

const units = [];

const coverTiles = [];

//Dice

function d6(){

    return Math.floor(Math.random() * 6) + 1;
}

function d3(){

    return Math.floor(Math.random() * 3) + 1;
}

//Phase Helpers

function getCurrentPhase(){

    return PHASES[gameState.phaseIndex];
}

//Distance

function getDistanceXY(x1,y1,x2,y2){
    return Math.max(Math.abs(x1 - x2),Math.abs(y1 - y2));
}

function getDistance(unitA,unitB){
    return getDistanceXY(unitA.x,unitA.y,unitB.x,unitB.y);
}

function areAdjacent(unitA,unitB){
    return (getDistance(unitA,unitB) <= 1);
}

//Unit lookups

function getUnitAt(x,y){

    return units.find(unit =>unit.count > 0 && unit.x === x && unit.y === y);
}

function getUnitById(id){

    return units.find(unit =>unit.id === id);
}

//Terrain

function isCover(x,y){
    return coverTiles.some(tile =>tile.x === x &&tile.y === y);
}

//Army Helpers

function calculateUnitHP(unit){

    if(unit.count <= 0)
        return 0;

    return (((unit.count - 1)*unit.hpPerModel)+unit.hp);
}

function getFactionHP(faction){

    let total = 0;

    units.forEach(unit => {
        if(unit.faction === faction)
            total +=calculateUnitHP(unit);
        
    });

    return total;
}

//Action Reset

function resetUnitActions(){

    units.forEach(unit => {

        unit.moved = false;

        unit.attacked = false;

        unit.charged = false;
    });
}
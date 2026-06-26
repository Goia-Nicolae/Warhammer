//Ai Startup

function factionIsAI(faction){
    const mode =document.getElementById("gameMode").value;
    if(mode === "aivai"){
        return true;
    }
    if(mode === "pvai" && faction === "Necrons"){
        return true;
    }
    if(mode === "aivp" && faction === "Marines"){
        return true;
    }
    return false;
}

function getDifficulty(faction){
    if(faction === "Marines"){
        return document.getElementById("marineDifficulty").value;
    }
    return document.getElementById("necronDifficulty").value;
}

function startAIIfNeeded(){

    if(gameState.battleEnded)
        return;

    if(factionIsAI(gameState.currentFaction)){
        setTimeout(runCurrentAI,300);
    }
}

function runCurrentAI(){

    if(gameState.battleEnded){
        return;
    }

    if(!factionIsAI(gameState.currentFaction)){
        return;
    }

    if(gameState.currentFaction ==="Marines"){
        runMarineTurn();
    }
    else{
        runNecronTurn();
    }
}


//Helper functions

function getEnemies(unit){

    return units.filter(enemy =>enemy.count > 0 
        &&enemy.faction !==unit.faction);
}

function getNearestEnemy(unit){

    const enemies =getEnemies(unit);

    if(enemies.length === 0){
        return null;
    }

    let best =enemies[0];

    let bestDistance =getDistance(unit,best);

    enemies.forEach(enemy => {

        const d =getDistance(unit,enemy);

        if(d < bestDistance){
            bestDistance = d;
            best = enemy;
        }
    });

    return best;
}

function getPriorityTargetMarine(unit){
    const enemies =getEnemies(unit);
    if(enemies.length === 0)
        return null;

    let best =enemies[0];

    let bestScore =-999;
    enemies.forEach(enemy => {

        let score = 0;

        if(enemy.name ==="Warden"){
            score += 20;
        }

        if(enemy.name ==="Necron Warriors"){
            score += 10;
        }

        score -=getDistance(unit,enemy);

        if(score >bestScore
        ){
            bestScore =score;

            best =enemy;
        }
    });
    return best;
}

function getPriorityTargetNecron(unit){

    const enemies =getEnemies(unit);
    if(enemies.length === 0)
        return null;

    let best =enemies[0];

    let bestScore =-999;

    enemies.forEach(enemy => {

        let score = 0;
        if(enemy.name ==="Primaris Captain"){
            score += 20;
        }
        if(enemy.name ==="Marine Squad"){
            score += 10;
        }
        score -=getDistance(unit,enemy);
        if(score >bestScore){
            bestScore =score;
            best =enemy;
        }
    });

    return best;
}

function getWeakestEnemy(faction){

    const enemies =units.filter(unit =>unit.count > 0 &&
            unit.faction !== faction);

    if(enemies.length === 0)
        return null;

    enemies.sort((a,b) => {
        const hpA =(a.count - 1) *a.hpPerModel +a.hp;
        const hpB =(b.count - 1) *b.hpPerModel +b.hp;
        return hpA - hpB;
    });

    return enemies[0];
}

//Movement Helper

function moveTowardTarget(unit,target)
{
    if(unit.moved ||unit.engagedWith)
        return;
    let bestX =unit.x;
    let bestY =unit.y;
    let bestDistance =getDistance(unit,target);

    for(let y = 0;y < GRID_HEIGHT;y++){

        for(let x = 0;x < GRID_WIDTH;x++){

            if(getUnitAt(x,y)){
                continue;
            }

            const cost =movementCost(unit,x,y);

            if(cost > unit.move){
                continue;
            }

            const distance =getDistanceXY(x,y,target.x,target.y);

            if(distance <bestDistance){
                bestDistance =distance;
                bestX = x;
                bestY = y;
            }
        }
    }
    moveUnit(unit,bestX,bestY);
}
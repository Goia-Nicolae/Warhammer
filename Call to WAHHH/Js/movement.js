// Movement Cost

function movementCost(unit,targetX,targetY){

    let cost = 0;
    const dx =Math.sign(targetX - unit.x);
    const dy =Math.sign(targetY - unit.y);
    let currentX =unit.x;
    let currentY =unit.y;

    while(currentX !== targetX ||currentY !== targetY){

        if(currentX !== targetX)
            currentX += dx;
        if(currentY !== targetY)
            currentY += dy;

        cost++;
        if(isCover(currentX,currentY) &&!unit.ignoresCover)
            cost += 2;
    }
    return cost;
}

//M Highlighting

function highlightMovement(unit){

    clearHighlights();

    document.querySelectorAll(".cell").forEach(cell => {
            const x =Number(cell.dataset.x);
            const y =Number(cell.dataset.y);

            if(getUnitAt(x,y))
                return;

            const cost =movementCost(unit,x,y);

            if(cost <= unit.move)
                cell.classList.add("move");
            
        });
}

//Move unit

function moveUnit(unit,x,y){
    if(unit.moved)
        return false;

    if(unit.engagedWith)
        return false;

    if(getUnitAt(x,y))
        return false;

    const cost =movementCost(unit,x,y);

    if(cost > unit.move)
        return false;

    unit.x = x;
    unit.y = y;

    unit.moved = true;

    addLog(`${unit.name} moved`);

    clearHighlights();

    updateUI();

    return true;
}

//Charge Targets

function canCharge(attacker,target){

    if(attacker.count <= 0)
        return false;

    if(attacker.charged)
        return false;

    if(attacker.engagedWith)
        return false;

    if(attacker.faction ===target.faction)
        return false;

    return true;
}

function highlightChargeTargets(attacker){

    clearHighlights();

    units.forEach(target => {
        if(!canCharge(attacker,target))
            return;

        const cell =getCell(target.x,target.y);

        if(cell)
            cell.classList.add("shoot");
        
    });
}

//Melee Cleanup

function cleanupMelee(){

    units.forEach(unit => {

        if(!unit.engagedWith)
            return;

        const enemy =getUnitById(unit.engagedWith);

        if(!enemy ||enemy.count <= 0){
            unit.engagedWith =null;

            return;
        }
        if(!areAdjacent(unit,enemy))
            unit.engagedWith =null;
        
    });
}

//Reanimation

function reanimateNecrons(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        if(unit.count <= 0)
            return;

        const heal =d3();
        unit.hp += heal;

        while(unit.hp >unit.hpPerModel && unit.count <unit.maxCount){

            unit.hp -=unit.hpPerModel;
            unit.count++;

            addLog(`${unit.name} reanimated one model`);
        }

        if(unit.hp >unit.hpPerModel)
            unit.hp =unit.hpPerModel;

        addLog(`${unit.name} healed ${heal}`);
    });
}

//Turn Advance

function advanceFaction(){

    cleanupMelee();

    if(gameState.currentFaction ==="Marines"){
        gameState.currentFaction ="Necrons";

        reanimateNecrons();
    }
    else{
        gameState.currentFaction ="Marines";

        gameState.turn++;
    }

    gameState.phaseIndex = 0;

    gameState.selectedUnit =null;

    resetUnitActions();

    updateUnitPanel(null);

    updateUI();

    startAIIfNeeded();

}

//Next Phase

function nextPhase(){

    cleanupMelee();

    gameState.phaseIndex++;

    if(gameState.phaseIndex >=PHASES.length){
        advanceFaction();

        return;
    }

    clearHighlights();

    gameState.selectedUnit =null;

    updateUnitPanel(null);

    updateUI();
}
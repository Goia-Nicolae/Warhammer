//Cover Bonus

function hasCoverBetween(attacker,target){

    const dx =target.x - attacker.x;

    const dy =target.y - attacker.y;

    const steps =Math.max(Math.abs(dx),Math.abs(dy));

    if(steps <= 1)
        return false;
    

    for(let i = 1;i < steps;i++){

        const x =Math.round(attacker.x +(dx * i / steps));

        const y =Math.round(attacker.y +(dy * i / steps));

        if(isCover(x,y))
            return true;
    }
    return false;
}

//Damage

function applyDamage(target,damage){
    while(damage > 0 &&target.count > 0){
        target.hp--;
        damage--;
        addLog(`${target.name} loses 1 HP`);
        if(target.hp <= 0){
            target.count--;
            if(target.count <= 0){
                target.hp = 0;
                if(target.engagedWith){
                    const enemy =getUnitById(target.engagedWith);
                    if(enemy){
                        enemy.engagedWith =null;
                    }
                }
                target.engagedWith =null;
                addLog(`${target.name} destroyed`);
                break;
            }
            target.hp =target.hpPerModel;
            addLog(`${target.name} loses a model`);
        }
    }
    updateUI();
    checkVictory();
}

//Hit Rolls

function rollHits(attacker,target,weapon){
    let hits = 0;
    let targetEvasion =target.evasion;
    if(hasCoverBetween(attacker,target)
    ){
        targetEvasion += 2;

        addLog(`${target.name} gains +2 cover evasion`);
    }

    const attacks =attacker.count *weapon.dice;
    addLog(`${attacker.name} makes ${attacks} attacks`);

    for(let i = 0;i < attacks;i++){
        const die =d6();
        const total =die +weapon.skill;
        const success =total >=targetEvasion;
        addLog(`Hit ${i+1}: ${die}+${weapon.skill}=${total} ${success ? "HIT" : "MISS"}`);
        if(success)
            hits++;
    }

    return hits;
}

//Roll Wounds

function rollWounds(hits,target,weapon){
    let wounds = 0;
    for(let i = 0;i < hits;i++){
        const die =d6();
        const total =die +weapon.ap;
        const success =total >=target.toughness;
        addLog(`Wound ${i+1}: ${die}+${weapon.ap}=${total} ${success ? "WOUND" : "FAIL"}`);
        if(success)
            wounds++;
    }
    return wounds;
}

//Shooting

function canShoot(attacker,target){

    if(!attacker.ranged)
        return false;
    

    if(attacker.attacked)
        return false;

    if(attacker.engagedWith)
        return false;

    if(attacker.faction ===target.faction)
        return false;

    const range =getDistance(attacker,target);

    return (range <=attacker.ranged.range);
}

function performRangedAttack(attacker,target){

    const weapon =attacker.ranged;

    addLog(`${attacker.name} fires ${weapon.name}`);

    const hits =rollHits(attacker,target,weapon);

    const wounds =rollWounds(hits,target,weapon);

    const damage =wounds *weapon.damage;

    addLog(`Damage: ${damage}`);

    if(damage > 0)
        applyDamage(target,damage);

    attacker.attacked =true;
}

//Shoot Highlights

function highlightShootTargets(attacker){

    clearHighlights();

    units.forEach(target => {

        if(canShoot(attacker,target)){
            const cell =getCell(target.x,target.y);

            if(cell)
                cell.classList.add("shoot");
        }
    });
}
//Melee

function performMeleeAttack(attacker,target){

    const weapon =attacker.melee;

    addLog(`${attacker.name} attacks ${target.name} in melee`);

    const hits =rollHits(attacker,target,weapon);

    const wounds =rollWounds(hits,target,weapon);

    const damage =wounds *weapon.damage;

    addLog(`Melee Damage: ${damage}`);

    if(damage > 0)
        applyDamage(target,damage);
}

/* |=====================================|
   |AND THEN THE WINGHED HUSSARS CHARGED |
   |=====================================| */

function performCharge(attacker,target){

    const chargeRoll =d3() + d3();//d6
    const needed =getDistance(attacker,target) - 1;
    addLog(`${attacker.name} charge roll ${chargeRoll} (needs ${needed})`);

    if(chargeRoll < needed){
        addLog("Charge failed");
        attacker.charged =true;
        return;
    }
    const dx =Math.sign(target.x - attacker.x);
    const dy =Math.sign(target.y - attacker.y);
    const engageX =target.x - dx;
    const engageY =target.y - dy;
    const blocker =getUnitAt(engageX,engageY);

    if(blocker &&blocker.id !== attacker.id){
        addLog("No room to engage target");
        return;
    }
    attacker.x =engageX;
    attacker.y =engageY;
    attacker.engagedWith =target.id;
    target.engagedWith =attacker.id;
    attacker.charged =true;
    addLog(`${attacker.name} reaches melee`);
    performMeleeAttack(attacker,target);
    if(target.count > 0){
        performMeleeAttack(target,attacker);
    }
    updateUI();
}

//Ongoing Melee

function resolveAllMelee(){

    const processed =new Set();

    units.forEach(unit => {

        if(!unit.engagedWith)
            return;

        if(processed.has(unit.id))
            return;

        const enemy =getUnitById(unit.engagedWith);

        if(!enemy ||enemy.count <= 0)
            return;

        performMeleeAttack(unit,enemy);

        if(enemy.count > 0){
            performMeleeAttack(enemy,unit);
        }

        processed.add(unit.id);

        processed.add(enemy.id);
    });
}

//Victory Check

function checkVictory(){

    const marinesAlive =units.some(unit =>unit.faction ==="Marines"&&unit.count > 0);

    const necronsAlive =units.some(unit =>unit.faction ==="Necrons"&&unit.count > 0);

    if(!marinesAlive){
        gameState.battleEnded =true;

        alert("Necrons Win!");
    }

    if(!necronsAlive){

        gameState.battleEnded =true;

        alert("Marines Win!");
    }
}

//End Battle

function endBattle(){

    if(gameState.turn < 4){
        alert("Battle may only end on Turn 4 or later.");
        return;
    }

    const marineHP =getFactionHP("Marines");

    const necronHP =getFactionHP("Necrons");

    gameState.battleEnded =true;

    if(marineHP > necronHP){
        alert(`Marines Win (${marineHP} HP vs ${necronHP} HP)`);
    }
    else if(necronHP > marineHP){
        alert(`Necrons Win (${necronHP} HP vs ${marineHP} HP)`);
    }
    else{
        alert("Draw");
    }
}
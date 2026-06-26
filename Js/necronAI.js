//Necron turn

function runNecronTurn(){

    const difficulty =getDifficulty("Necrons");

    if(difficulty ==="easy"){
        runNecronEasy();
        return;
    }

    if(difficulty ==="medium"){
        runNecronMedium();
        return;
    }

    runNecronHard();
}

//Easy

function runNecronEasy(){

    setTimeout(() => {
        necronMovementEasy();

        updateUI();
    },300);

    setTimeout(() => {
        necronShootingEasy();

        updateUI();
    },700);

    setTimeout(() => {
        necronChargeEasy();
        updateUI();

    },1100);

    setTimeout(() => {

        nextPhase();
        nextPhase();
        nextPhase();

    },1500);
}

function necronMovementEasy(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        const target =getNearestEnemy(unit);

        if(target)
            moveTowardTarget(unit,target);
    
    });
}

function necronShootingEasy(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        const target =getNearestEnemy(unit);

        if(target &&canShoot(unit,target))
            performRangedAttack(unit,target);
        
    });
}

function necronChargeEasy(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        const target =getNearestEnemy(unit);

        if(target)
            performCharge(unit,target);

    });
}

//Medium

function runNecronMedium(){

    setTimeout(() => {

        necronMovementMedium();

        updateUI();

    },300);

    setTimeout(() => {

        necronShootingMedium();

        updateUI();

    },700);

    setTimeout(() => {

        necronChargeMedium();

        updateUI();

    },1100);

    setTimeout(() => {

        nextPhase();
        nextPhase();
        nextPhase();

    },1500);
}

function necronMovementMedium(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;
        

        const target =getPriorityTargetNecron(unit);

        if(target)
            moveTowardTarget(unit,target);
        
    });
}

function necronShootingMedium(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        const target =getPriorityTargetNecron(unit);

        if(target && canShoot(unit,target))
            performRangedAttack(unit,target);
        
    });
}

function necronChargeMedium(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        //Only Scarabs actively charge.

        if(unit.name ==="Scarab"){

            const target =getPriorityTargetNecron(unit);

            if(target)
                performCharge(unit,target);
    
        }
    });
}

//Hard

function runNecronHard(){

    setTimeout(() => {

        necronMovementHard();

        updateUI();

    },300);

    setTimeout(() => {

        necronShootingHard();

        updateUI();

    },700);

    setTimeout(() => {

        necronChargeHard();

        updateUI();

    },1100);

    setTimeout(() => {

        nextPhase();
        nextPhase();
        nextPhase();

    },1500);
}


function necronMovementHard(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        const target =getPriorityTargetNecron(unit);

        if(!target)
            return;

        //Scarabs will rush, the others will try to stay away from melee

        if(unit.name ==="Scarab"){
            moveTowardTarget(unit,target);

            return;
        }

        const distance =getDistance(unit,target);

        if(distance > 10)
            moveTowardTarget(unit,target);
        
    });
}


function necronShootingHard(){

    const focusTarget =getWeakestEnemy("Necrons");

    if(!focusTarget)
        return;

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        if(canShoot(unit,focusTarget))
            performRangedAttack(unit,focusTarget);

    });
}



function necronChargeHard(){

    units.forEach(unit => {

        if(unit.faction !=="Necrons")
            return;

        //Scarabs will always charge

        if(unit.name ==="Scarab"){
            const target =getPriorityTargetNecron(unit);

            if(target)
                performCharge(unit,target);
            
        }
    });
}
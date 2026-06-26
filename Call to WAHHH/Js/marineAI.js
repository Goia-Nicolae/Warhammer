//Marine Turn

function runMarineTurn(){

    const difficulty =getDifficulty("Marines");

    if(difficulty ==="easy")
        {
            runMarineEasy();
            return;
        }

    if(difficulty ==="medium"){
        runMarineMedium();
        return;
    }

    runMarineHard();
}

//Easy

function runMarineEasy(){
    setTimeout(() => {
        marineMovementEasy();
        updateUI();
    },300);
    setTimeout(() => {
        marineShootingEasy();
        updateUI();
    },700);
    setTimeout(() => {
        marineChargeEasy();
        updateUI();
    },1100);
    setTimeout(() => {
        nextPhase();
        nextPhase();
        nextPhase();
    },1500);
}

function marineMovementEasy(){

    units.forEach(unit => {

        if(unit.faction !=="Marines")
            return;
        

        const target =getNearestEnemy(unit);

        if(target)
            moveTowardTarget(unit,target);
        
    });
}

function marineShootingEasy(){

    units.forEach(unit => {

        if(unit.faction !=="Marines")
            return;

        const target =getNearestEnemy(unit);

        if(target &&canShoot(unit,target))
            performRangedAttack(unit,target);
        
    });
}

function marineChargeEasy(){

    units.forEach(unit => {

        if(unit.faction !=="Marines")
            return;
        

        const target =getNearestEnemy(unit);

        if(target)
            performCharge(unit,target);
        
    });
}

//Medium

function runMarineMedium(){

    setTimeout(() => {

        marineMovementMedium();

        updateUI();

    },300);

    setTimeout(() => {

        marineShootingMedium();

        updateUI();

    },700);

    setTimeout(() => {

        marineChargeMedium();

        updateUI();

    },1100);

    setTimeout(() => {

        nextPhase();
        nextPhase();
        nextPhase();

    },1500);
}

function marineMovementMedium(){

    units.forEach(unit => {
        if(unit.faction !=="Marines")
            return;

        const target =getPriorityTargetMarine(unit);
        if(target)
            moveTowardTarget(unit,target);
        
    });
}

function marineShootingMedium(){

    units.forEach(unit => {
        if(unit.faction !=="Marines")
            return;

        const target =getPriorityTargetMarine(unit);
        if(target &&canShoot(unit,target))
            performRangedAttack(unit,target);
        
    });
}

function marineChargeMedium(){

    units.forEach(unit => {

        if(unit.faction !=="Marines")
            return;
        
        //Captain becomes aggressive on medium.

        if(unit.name ==="Primaris Captain"){
            const target =getPriorityTargetMarine(unit);
            if(target)
                performCharge(unit,target);
        }
    });
}

//Hard

function runMarineHard(){

    setTimeout(() => {

        marineMovementHard();

        updateUI();

    },300);

    setTimeout(() => {

        marineShootingHard();

        updateUI();

    },700);

    setTimeout(() => {

        marineChargeHard();

        updateUI();

    },1100);

    setTimeout(() => {

        nextPhase();
        nextPhase();
        nextPhase();

    },1500);
}

function marineMovementHard(){

    units.forEach(unit => {

        if(unit.faction !=="Marines")
            return;

        const target =getPriorityTargetMarine(unit);

        if(target)
            moveTowardTarget(unit,target);

    });
}

function marineShootingHard(){

    units.forEach(unit => {

        if(unit.faction !=="Marines")
            return;

        const target =getWeakestEnemy("Marines");

        if(target &&canShoot(unit,target))
            performRangedAttack(unit,target);

    });
}

function marineChargeHard(){

    units.forEach(unit => {

        if(unit.faction !=="Marines")
            return;
        
        //Hard Marines love melee

        const target =getPriorityTargetMarine(unit);

        if(target)
            performCharge(unit,target);
        
    });
}
//Grid Click Handler

grid.addEventListener("click",
    event => {
        if(gameState.battleEnded)
            return;

        const cell =event.target.closest(".cell");

        if(!cell)
            return;

        const x =Number(cell.dataset.x);

        const y =Number(cell.dataset.y);

        const clickedUnit =getUnitAt(x,y);

        const phase =getCurrentPhase();

        // SELECT UNIT

        if(clickedUnit){

            if(clickedUnit.faction ===gameState.currentFaction){
                
                selectUnit(clickedUnit);

                clearHighlights();

                if(phase ==="Movement"){
                    if(!clickedUnit.moved &&!clickedUnit.engagedWith)
                        highlightMovement(clickedUnit);
                    
                }
                else if(phase ==="Shooting"){
                    if(!clickedUnit.attacked)
                        highlightShootTargets(clickedUnit);
                    
                }

                else if(phase ==="Charge"){
                    if(!clickedUnit.charged &&!clickedUnit.engagedWith)
                        highlightChargeTargets(clickedUnit);
                }

                return;
            }
        }
        //NO UNIT SELECTED
        if(!gameState.selectedUnit)
            return;
        const unit =gameState.selectedUnit;
        // MOVEMENT
        if(phase ==="Movement"){
            moveUnit(unit,x,y);
            return;
        }
        // SHOOTING
        if(phase ==="Shooting"){
            if(!clickedUnit)
                return;

            if(clickedUnit.faction ===unit.faction)
                return;

            if(canShoot(unit,clickedUnit)){
                performRangedAttack(unit,clickedUnit);
                clearHighlights();
                updateUI();
            }
            return;
        }
        // CHARGE
        if(phase ==="Charge"){

            if(!clickedUnit)
                return;
            
            if(clickedUnit.faction ===unit.faction)
                return;

            performCharge(unit,clickedUnit);

            clearHighlights();

            updateUI();
        }
    }
);

//Next Phase Button

document.getElementById("nextPhaseBtn").addEventListener("click",() => {

            if(gameState.battleEnded)
                return;
                       //  Ongoing meleeoccurs duringShooting phase

            if(getCurrentPhase() ==="Shooting")
                resolveAllMelee();

            nextPhase();
        }
    );

//End Battle Button

document.getElementById("endBattleBtn").addEventListener("click",() => {

            if(gameState.battleEnded)
                return;

            endBattle();
        }
    );

//Start Game

function startGame(){

    createGrid();

    createCoverMap();

    createStartingUnits();

    updateUnitPanel(null);

    updateUI();

    addLog("Battle started");

    addLog("Marines have initiative");

    startAIIfNeeded();
}

//Init

startGame();

document.getElementById("gameMode").addEventListener("change",startAIIfNeeded);
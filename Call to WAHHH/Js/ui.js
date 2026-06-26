/* ==========================================
   UI ELEMENTS
   ========================================== */

const turnElement =document.getElementById("turn");

const phaseElement =document.getElementById("phase");

const activeFactionElement =document.getElementById("activeFaction");

const logElement =document.getElementById("log");

/* ==========================================
   COMBAT LOG
   ========================================== */

function addLog(text){

    const entry =document.createElement("div");

    entry.textContent =`[T${gameState.turn} ${gameState.currentFaction}] ${text}`;

    logElement.prepend(entry);
}

/* ==========================================
   TOP BAR
   ========================================== */

function updateTopBar(){

    turnElement.textContent =gameState.turn;

    phaseElement.textContent =getCurrentPhase();

    activeFactionElement.textContent =gameState.currentFaction;
}

/* ==========================================
   SELECTED UNIT PANEL
   ========================================== */

function updateUnitPanel(unit){

    document.getElementById("unitName").textContent =unit ? unit.name : "-";

    document.getElementById("unitFaction").textContent =unit ? unit.faction : "-";

    document.getElementById("unitCount").textContent =unit ? unit.count : "-";

    document.getElementById("unitHP").textContent =unit? `${unit.hp}/${unit.hpPerModel}`: "-";

    document.getElementById("unitMove").textContent =unit ? unit.move : "-";

    document.getElementById("unitEvasion").textContent =unit ? unit.evasion : "-";

    document.getElementById("unitToughness").textContent =unit ? unit.toughness : "-";

    document.getElementById("unitWeapon").textContent =
        unit? (unit.ranged? unit.ranged.name: unit.melee.name): "-";
}

//Army Status

function updateArmyStatus(){

    let marineUnits = 0;
    let necronUnits = 0;

    units.forEach(unit => {

        if(unit.count <= 0)
            return;

        if(unit.faction ==="Marines")
            marineUnits++;
        else{
            necronUnits++;
        }
    });

    document.getElementById("marineTotalHp").textContent =getFactionHP("Marines");

    document.getElementById("necronTotalHp").textContent =getFactionHP("Necrons");

    document.getElementById("marineUnitsAlive").textContent =marineUnits;

    document.getElementById("necronUnitsAlive").textContent =necronUnits;
}

//Highlighting

function clearHighlights(){

    document.querySelectorAll(".cell").forEach(cell => {
            cell.classList.remove("move","shoot");
        });
}

/* ==========================================
   SELECTION
   ========================================== */

function selectUnit(unit){

    if(!unit ||unit.count <= 0){
        return;
    }

    gameState.selectedUnit =unit;

    updateUnitPanel(unit);

    renderBoard();
}


function updateUI(){

    updateTopBar();

    updateArmyStatus();

    renderBoard();
}
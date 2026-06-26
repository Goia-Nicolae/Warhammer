//Unit id counter

let nextUnitId = 1;

//Unit Creation

function createUnit(data){

    return {
        id:nextUnitId++,
        name:data.name,
        faction:data.faction,
        x:data.x,
        y:data.y,
        count:data.count,
        maxCount:data.maxCount,
        hp:data.hpPerModel,
        hpPerModel:data.hpPerModel,
        move:data.move,
        evasion:data.evasion,
        toughness:data.toughness,
        ranged:data.ranged,
        melee:data.melee,
        ignoresCover:data.ignoresCover || false,
        moved: false,
        attacked: false,
        charged: false,
        engagedWith: null
    };
}

/* DEPLOYMENT:
    Marines Lower left
    Necrons Upper right
*/

function createStartingUnits(){

    units.length = 0;
    units.push(
        createUnit({
            faction:"Marines",
            name:"Marine Squad",
            x: 2,
            y: 10,
            count: 5,
            maxCount: 5,
            hpPerModel: 2,
            move: 6,
            evasion: 2,
            toughness: 4,
            ranged: {
                name:"Bolt Pistol",
                range: 18,
                dice: 1,
                skill: 3,
                damage: 1,
                ap: 1
            },

            melee: {
                name:"Chainsword",
                dice: 4,
                skill: 3,
                damage: 1,
                ap: 1
            }
        })
    );


    units.push(
        createUnit({

            faction:"Marines",

            name:"Primaris Captain",

            x: 4,
            y: 9,

            count: 1,
            maxCount: 1,
            hpPerModel: 6,

            move: 6,

            evasion: 5,
            toughness: 4,

            ranged: {
                name:"Master-Crafted Boltgun",
                range: 24,
                dice: 2,
                skill: 2,
                damage: 1,
                ap: 1
            },

            melee: {
                name:"Relic Blade",
                dice: 6,
                skill: 2,
                damage: 1,
                ap: 1
            }
        })
    );


    units.push(

        createUnit({

            faction:"Necrons",

            name:"Necron Warriors",

            x: 17,
            y: 1,

            count: 10,
            maxCount: 10,
            hpPerModel: 1,

            move: 5,

            evasion: 1,
            toughness: 4,

            ranged: {
                name:"Gauss Flayer",

                range: 24,

                dice: 2,

                skill: 4,
                damage: 2,
                ap: 0
            },

            melee: {

                name:"Bayonet",

                dice: 1,

                skill: 4,
                damage: 1,
                ap: 0
            }
        })
    );



    units.push(

        createUnit({

            faction:"Necrons",

            name:"Warden",

            x: 15,
            y: 2,

            count: 1,
            maxCount: 1,
            hpPerModel: 4,

            move: 5,

            evasion: 4,
            toughness: 5,

            ranged: {

                name:"Relic Gauss Blaster",

                range: 24,

                dice: 2,

                skill: 3,
                damage: 2,
                ap: 1
            },

            melee: {

                name:"Sword",

                dice: 4,

                skill: 3,
                damage: 1,
                ap: 0
            }
        })
    );


    units.push(

        createUnit({

            faction:"Necrons",

            name:"Scarab",

            x: 18,
            y: 3,

            count: 3,
            maxCount: 3,
            hpPerModel: 4,

            move: 10,

            evasion: 4,
            toughness: 2,

            ignoresCover: true,
            ranged: null,

            melee: {

                name:"Bite",

                dice: 2,

                skill: 5,
                damage: 1,
                ap: 0
            }
        })
    );
}
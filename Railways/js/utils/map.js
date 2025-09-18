//E === EMPTY
//O === OASIS
//MBR === MOUNTAIN BOTTOM RIGHT
//MBL === MOUNTAIN BOTTOM LEFT
//MTR === MOUNTAIN TOP RIGHT
//MTL === MOUNTAIN TOP LEFT
//B === BRIDGE VERTICAL
//BH === BRIDGE HORIZONTAL

//Easy Maps
const mape1 = [
    ['E', 'MBL', 'E', 'E', 'O'],
    ['E', 'E', 'E', 'B', 'O'],
    ['B', 'E', 'MTL', 'E', 'E'],
    ['E', 'E', 'E', 'O', 'E'],
    ['E', 'E', 'MTR', 'E', 'E']
];

const mape2 = [
    ['O', 'E', 'BH', 'E', 'E'],
    ['E', 'MTL', 'E', 'E', 'MTL'],
    ['B', 'O', 'MTR', 'E', 'E'],
    ['E', 'E', 'E', 'O', 'E'],
    ['E', 'E', 'E', 'E', 'E']
];

const mape3 = [
    ['E', 'E', 'BH', 'E', 'E'],
    ['E', 'E', 'E', 'E', 'B'],
    ['E', 'MTL', 'B', 'E', 'B'],
    ['E', 'O', 'E', 'E', 'B'],
    ['E', 'BH', 'E', 'E', 'MTL']
];

const mape4 = [
    ['E', 'E', 'E', 'BH', 'E'],
    ['E', 'E', 'E', 'E', 'E'],
    ['B', 'E', 'MBL', 'E', 'MBL'],
    ['E', 'E', 'E', 'E', 'E'],
    ['E', 'E', 'O', 'MTR', 'E']
];

const mape5 = [
    ['E', 'E', 'BH', 'E', 'E'],
    ['E', 'MBR', 'E', 'E', 'E'],
    ['B', 'E', 'E', 'MTR', 'E'],
    ['E', 'E', 'B', 'O', 'E'],
    ['E', 'MTL', 'E', 'E', 'E']
];

const easymaps = [mape1, mape2, mape3, mape4, mape5];

//Hard maps
const maph1 = [
    ['MBR', 'E', 'E', 'E', 'E', 'E', 'MBL'],
    ['MTR', 'E', 'BH', 'BH', 'E', 'E', 'E'],
    ['MBR', 'BH', 'MBL', 'MBR', 'MTL', 'E', 'E'],
    ['E', 'O', 'B', 'B', 'O', 'E', 'E'],
    ['B', 'E', 'MTL', 'MTR', 'MBL', 'E', 'O'],
    ['E', 'E', 'BH', 'BH', 'E', 'E', 'E'],
    ['MTR', 'E', 'E', 'E', 'E', 'E', 'MTL']
];

const maph2 = [
    ['E', 'E', 'E', 'E', 'E', 'E', 'E'],
    ['E', 'E', 'E', 'B', 'E', 'MTL', 'E'],
    ['E', 'E', 'MTR', 'E', 'E', 'E', 'E'],
    ['E', 'BH', 'E', 'O', 'E', 'BH', 'E'],
    ['E', 'E', 'MTL', 'E', 'MBL', 'E', 'E'],
    ['B', 'E', 'E', 'E', 'E', 'MTR', 'E'],
    ['E', 'E', 'E', 'E', 'E', 'E', 'E']
];

const maph3 = [
    ['E', 'E', 'E', 'E', 'E', 'E', 'E'],
    ['E', 'E', 'E', 'E', 'E', 'MBR', 'E'],
    ['E', 'BH', 'BH', 'E', 'MBL', 'E', 'E'],
    ['E', 'E', 'E', 'E', 'E', 'E', 'E'],
    ['E', 'E', 'MBR', 'E', 'O', 'E', 'E'],
    ['E', 'MTL', 'E', 'B', 'E', 'E', 'E'],
    ['E', 'E', 'E', 'E', 'E', 'E', 'E']
];

const hardmaps = [maph1, maph2, maph3]
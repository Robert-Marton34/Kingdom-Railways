//Easy Maps

//Empty Horizontal === EH
//Empty Vertical === EV
//Empty Curve Bottom Right === ECBR
//Empty Curve Top Right === ECTR
//Empty Curve Bottom Left === ECBL
//Empty Curve Top Left === ECTL
//Mountain === M
//Bridge === B
//Oasis === O

const solue1 = [
    ['ECBR', 'M', 'ECBR', 'ECBL', 'O'],
    ['EH', 'EH', 'EH', 'B', 'O'],
    ['B', 'ECTR', 'M', 'ECTR', 'ECBL'],
    ['EH', 'ECBR', 'ECBL', 'O', 'EH'],
    ['ECTR', 'ECTL', 'M', 'EV', 'ECTL']
];

const solue2 = [
    ['O', 'ECBR', 'B', 'EV', 'ECBL'],
    ['ECBR', 'M', 'ECBR', 'EV', 'M'],
    ['B', 'O', 'M', 'EV', 'ECBL'],
    ['EH', 'ECBR', 'ECBL', 'O', 'EH'],
    ['ECTR', 'ECTL', 'ECTR', 'EV', 'ECTL']
];

const solue3 = [
    ['ECBR', 'EV', 'B', 'EV', 'ECBL'],
    ['ECTR', 'ECBL', 'ECBR', 'ECBL', 'B'],
    ['ECBR', 'M', 'B', 'EH', 'B'],
    ['EH', 'O', 'EH', 'EH', 'B'],
    ['ECTR', 'B', 'ECTL', 'ECTR', 'M']
];

const solue4 = [
    ['ECBR', 'ECBL', 'ECBR', 'B', 'ECBL'],
    ['EH', 'ECTR', 'ECTL', 'ECBR', 'ECTL'],
    ['B', 'ECBR', 'M', 'ECTR', 'M'],
    ['EH', 'EH', 'ECTR', 'ECBL', 'EH'],
    ['ECTR', 'ECTL', 'O', 'M', 'ECTL']
];

const solue5 = [
    ['ECBR', 'EV', 'B', 'EV', 'ECBL'],
    ['EH', 'M', 'ECBL', 'ECBR', 'ECTL'],
    ['B', 'EH', 'EH', 'M', 'ECBL'],
    ['EH', 'EH', 'B', 'O', 'EH'],
    ['ECTR', 'M', 'ECTR', 'EV', 'ECTL']
];

const solutioneasy = [solue1, solue2, solue3, solue4, solue5];
//Hard soultions


const soluh1 = [
    ['M', 'EV', 'EV', 'EV', 'EV', 'EV', 'M'],
    ['M', 'EV', 'B', 'B', 'ECBL', 'ECBR', 'ECTL'],
    ['M', 'B', 'M', 'M', 'M', 'ECTR', 'ECBL'],
    ['EH', 'O', 'B', 'B', 'O', 'ECBR', 'ECTL'],
    ['B', 'ECBR', 'M', 'M', 'M', 'EH', 'O'],
    ['EH', 'ECTR', 'B', 'B', 'ECTL', 'ECTR', 'ECBL'],
    ['M', 'EV', 'EV', 'EV', 'EV', 'EV', 'M']
];

const soluh2 = [
    ['ECBR', 'EV', 'ECBL', 'ECBR', 'ECBL', 'ECBR', 'ECBL'],
    ['ECTR', 'ECBL', 'EH', 'B', 'ECTR', 'M', 'EH'],
    ['ECBR', 'ECTL', 'M', 'ECTL', 'ECBR', 'EV', 'ECTL'],
    ['ECTR', 'B', 'ECBL', 'O', 'ECTR', 'B', 'ECBL'],
    ['ECBR', 'EV', 'M', 'ECBR', 'M', 'ECBR', 'ECTL'],
    ['B', 'ECBR', 'ECBL', 'EH', 'EH', 'M', 'ECBL'],
    ['ECTR', 'ECTL', 'ECTR', 'ECTL', 'ECTR', 'EV', 'ECTL']
];

const soluh3 = [
    ['ECBR', 'ECBL', 'ECBR', 'ECBL', 'ECBR', 'EV', 'ECBL'],
    ['EH', 'ECTR', 'ECTL', 'ECTR', 'ECTL', 'M', 'ECTL'],
    ['ECTR', 'B', 'B', 'EV', 'M', 'ECTR', 'ECBL'],
    ['ECBR', 'EV', 'EV', 'EV', 'ECTL', 'ECBR', 'ECTL'],
    ['ECTR', 'ECBL', 'M', 'ECBL', 'O', 'ECTR', 'ECBL'],
    ['ECBR', 'M', 'EH', 'B', 'ECBR', 'ECBL', 'EH'],
    ['ECTR', 'EV', 'ECTL', 'ECTR', 'ECTL', 'ECTR', 'ECTL']
];

const solutionhard = [soluh1, soluh2, soluh3];
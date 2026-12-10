export {}

type Class = {
    id: string;
    start: number;
    end: number;
}

const classes: Class[] = [
    { id: "A", start: 9, end: 12 },
    { id: "B", start: 10, end: 11 },
    { id: "C", start: 11, end: 14 },
    { id: "D", start: 13, end: 15 },
    { id: "E", start: 16, end: 18 }
];

function findClassConflicts(classes:Class[]):string[][] {
    const sortedClasses:Class[] = [...classes].sort((a, b) => a.start - b.start)
    let conflicts:string[][] = []

    for(let i= 0; i<sortedClasses.length; i++){
        for (let j= i + 1; j<sortedClasses.length; j++){
            if(sortedClasses[j].start >= sortedClasses[i].end){
                break;
            }

            if(sortedClasses[i].end > sortedClasses[j].start){
                conflicts.push([sortedClasses[i].id , sortedClasses[j].id])
            }
        }
    }
    return conflicts;
}

console.log(findClassConflicts(classes));
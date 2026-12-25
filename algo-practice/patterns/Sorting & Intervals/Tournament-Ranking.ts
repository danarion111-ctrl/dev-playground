export {}

type Player = {
    name: string;
    points: number;
    age: number;
};

const players: Player[] = [
    { name: "Mark", points: 80, age: 17 },
    { name: "Alex", points: 100, age: 16 },
    { name: "Daniel", points: 80, age: 15 },
    { name: "Bob", points: 100, age: 17 }
];

function sortPlayers(players: Player[]):Player[] {
    players.sort((a, b) => b.points - a.points ||
        a.name.localeCompare(b.name ,'eng') ||
        a.age - b.age
    );
    return players;
}

console.log(sortPlayers(players));
// Elevator Saga — Level 2
// Strategy: continuously visit all 5 floors.
// Goal: transport 20 passengers within 60 seconds.
({
    init: function(elevators, floors) {
        var elevator = elevators[0];

        elevator.on("idle", function() {
            elevator.goToFloor(0);
            elevator.goToFloor(1);
            elevator.goToFloor(2);
            elevator.goToFloor(3);
            elevator.goToFloor(4);
        });
    },

    update: function(dt, elevators, floors) {

    }
})
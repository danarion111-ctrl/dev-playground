// Elevator Saga — Level 1
// Strategy: sequentially visit floors 0, 1 and 2.
// Result: transported 15 passengers within 60 seconds.

({
    init: function(elevators, floors) {
        var elevator = elevators[0];

        elevator.on("idle", function() {
            elevator.goToFloor(0);
            elevator.goToFloor(1);
            elevator.goToFloor(2);
        });
    },

    update: function(dt, elevators, floors) {
        // We normally don't need to do anything here
    }
});
// Program 1: Create a custom EventEmitter that triggers "greet" or "exit".

import EventEmitter from 'events';
class MyEmitter extends EventEmitter {}
const event = new MyEmitter();

event.on("greet", (name) => {
    console.log(`Hello ${name}`);
});

event.on("exit", () => {
    console.log("Exiting custom event emitter...");
});

event.emit("greet", "CSE25");
event.emit("exit");
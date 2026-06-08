function fulfilled() {
    console.log("promise completed");
}

function rejected() {
    console.log("promise rejected");
}

let p = new Promise((res, rej) => {
    let promiseCompleted = true;

    if (promiseCompleted === true) {
        res();
    } else {
        rej();
    }
});

p
.then(fulfilled)
.catch(rejected);
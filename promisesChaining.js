// promises chaining (WORKING VERSION)

const ticketBooking = () => {
    return new Promise((resolve, reject) => {
        resolve("Ticket booked → ");
    });
};

const popcorn = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg + "Got popcorn → ");
    });
};

const coke = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg + "Got coke → ");
    });
};

ticketBooking()
    .then((result) => {
        return popcorn(result);
    })
    .then((result) => {
        return coke(result);
    })
    .then((result) => {
        console.log(result + "Movie started 🎬");
    })
    .catch((error) => {
        console.log("Error occurred", error);
    });

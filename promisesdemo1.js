//constant bubble game
    // Promise example
    const bubbleGame = new Promise((resolve, reject) => {
      const randomNumber = Math.floor(Math.random() * 10) + 1;
      console.log("Random Number:", randomNumber);

      if (randomNumber > 5) {
        resolve("High score");
      } else {
        reject("You are getting less score");
      }
    });

    // consume promise
    bubbleGame
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  

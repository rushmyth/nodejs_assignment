// promise.js
function showMessage() {
  return new Promise((resolve, reject) => {
    resolve("Hello! This is a message from a Promise.");
  });
}

// Calling the promise
showMessage()
  .then(msg => console.log(msg))
  .catch(err => console.error(err));

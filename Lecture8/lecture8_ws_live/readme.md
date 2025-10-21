# WebSocket with Node.js: A Practical Example

1. Initialize a new Node.js project within the directory of your choice as follows:
`npm init -y`

2. Install Express and WebSocket as follows:
`npm install express ws`

3. For the server-side implementation, create a file called `server.js`. 
Follow along in the `server.js` file.

4. For the client-side implementation, create a file called `index.html`.
Follow along in the `index.html` file.

5. Start the server by running the following command in your terminal: ```node server.js```. 
Open `index.html` in your web browser by simply double-clicking on the file.

## Server-side Implementation

- Import the necessary modules: express to create our HTTP server and `ws` for WebSocket functionality.
- Create an Express app.
- Initialize a WebSocket server using `ws` and attach it to the same HTTP server that Express is running on. In this example, we will use the port 8080 for WebSocket communication.
- The WebSocket server listens for incoming connections. When a client connects, it logs a message to the console.
- Set up event listeners for the WebSocket instance: message for incoming messages and close for disconnections.
- When a message is received from a client, the server logs the message and broadcasts it to all connected clients.
- When a client disconnects, the server logs a message to the console.

## Client-side Implementation

- Create a basic HTML page with a heading, a `div` to display messages, an input field to type messages, 
and a "Send" button to send messages.
- Establish a WebSocket connection to our server at `ws://localhost:8080`.
- Add event listeners for `open` to log when the connection is established and `message` to display incoming messages 
in the messages `div`.
- In the example here, when the "Send" button is clicked, the `sendMessage()` function retrieves the message from the input field, 
sends it to the server using the WebSocket connection, and clears the input field.


## Miscellaneous Tips

- After running your web-socket server:
  - `localhost:[port]/client.html` -> you will get the message "upgrade required"
  - `file:///[folder]/client.html` -> you can see your HTML file

Since you do not have any web-server with a web-socket or you did not configure your web server 
for your web-socket, you should use your file system.
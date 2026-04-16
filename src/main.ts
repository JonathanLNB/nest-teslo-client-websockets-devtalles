import './style.css'
import {connectToServer} from "./socket-client.ts";
import {connect} from "socket.io-client";

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div>
    <h1>Web Socket - Client</h1>
    <input id="jwt-token" placeholder="Json Web Token"/>
    <button id="btn-connect"> Connect</button>
    
    <br>
    
    <span id="server-status" >offline</span>
    
    <ul id="clients-ul"></ul>
    
    <form id="message-form">
    <input type="text" placeholder="message" id="message-input"/>
    
    
    <h3>Messages</h3>
    <ul id="messages-ul"></ul>
</form>
</div>
`

const inputJwt = document.querySelector<HTMLInputElement>("#jwt-token")!;
const btnConnect = document.querySelector<HTMLButtonElement>("#btn-connect")!;

btnConnect.addEventListener('click', () => {
    if(inputJwt.value.trim().length <= 0) return alert("Please enter Jwt");
    connectToServer(inputJwt.value.trim());
});


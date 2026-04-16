import {Manager, Socket} from "socket.io-client";

let socket: Socket;

export const connectToServer = (token: string) => {
    const manager = new Manager('http://localhost:3000/socket.io/socket.io.js', {
        extraHeaders: {
            authentication: token
        }
    });

    socket?.removeAllListeners();
    socket = manager.socket('/');
    addListeners();
}

const addListeners = () => {
    const serverStatusLabel = document.querySelector('#server-status')!;
    const clientsUl = document.querySelector('#clients-ul')!;
    const messagesUl = document.querySelector('#messages-ul')!;

    const messageForm = document.querySelector('#message-form')!;
    const messageInput: HTMLInputElement = document.querySelector<HTMLInputElement>('#message-input')!;

    socket.on('connect', () => {
        serverStatusLabel.innerHTML = 'Connected';
        console.log('Connected to server');
    })
    socket.on('disconnect', () => {
        serverStatusLabel.innerHTML = 'Offline';
        console.log('Disconnect to server');
    })
    socket.on('clients-updated', (clients: string[]) => {
        console.log('Clients updated', clients);
        let clientsHtml = '';
        clients.forEach((clientId: string) => {
            clientsHtml += `<li>${clientId}</li>`
        })
        clientsUl.innerHTML = clientsHtml;
    })

    socket.on('message-from-server', (payload: { fullName: string, message: string }) => {
        const newMessage = `
        <li>
            <strong>${payload.fullName}:</strong>        
            <strong>${payload.message}</strong>        
        </li>`;
        const li = document.createElement('li');
        li.innerHTML = newMessage;
        messagesUl.append(li);
    })

    messageForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (messageInput.value.trim().length <= 0) return;

        socket.emit('message-from-client', {
            id: socket.id,
            message: messageInput.value,
        });

        messageInput.value = '';
    })
}

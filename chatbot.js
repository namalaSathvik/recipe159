
var chatHTML =
  '<button id="chat-button">&#128172;</button>' +
  '<div id="chat-box">' +
  '<div id="chat-header">&#127859; Chef Bot - ask me about recipes</div>' +
  '<div id="chat-messages"></div>' +
  '<div id="chat-quick">' +
  '<button>Easy recipes</button>' +
  '<button>Vegetarian recipes</button>' +
  '<button>Suggest something</button>' +
  '</div>' +
  '<form id="chat-form">' +
  '<input id="chat-input" type="text" placeholder="Type your question..." autocomplete="off">' +
  '<button id="chat-send" type="submit">Send</button>' +
  '</form></div>';

var holder = document.createElement('div');
holder.innerHTML = chatHTML;
document.body.appendChild(holder);

var chatBox = document.getElementById('chat-box');
var messages = document.getElementById('chat-messages');
var input = document.getElementById('chat-input');

document.getElementById('chat-button').onclick = function () {
  chatBox.style.display = chatBox.style.display === 'flex' ? 'none' : 'flex';

  if (messages.children.length === 0) {
    addMessage('Hi! I am Chef Bot. What would you like to cook?', 'bot');
  }
};

function addMessage(text, who) {
  var div = document.createElement('div');
  div.className = 'msg ' + who;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

function sendMessage(text) {
  addMessage(text, 'user');

  var reply;
  var q = text.toLowerCase();

  if (q.includes('easy')) {
    reply = 'Try vegetable pulao, tomato rice or bread omelette!';
  } else if (q.includes('vegetarian')) {
    reply = 'Try paneer curry, veg biryani or aloo paratha!';
  } else if (q.includes('suggest')) {
    reply = 'Try vegetable fried rice. It is simple and tasty!';
  } else if (q.includes('ingredient')) {
    reply = 'Which dish do you want ingredients for?';
  } else if (q.includes('hello') || q.includes('hi')) {
    reply = 'Hello! Welcome to Chef Bot!';
  } else {
    reply = 'Ask me about easy recipes, vegetarian recipes or ingredients!';
  }

  addMessage(reply, 'bot');
}

document.getElementById('chat-form').onsubmit = function (e) {
  e.preventDefault();

  var text = input.value.trim();

  if (text !== '') {
    sendMessage(text);
    input.value = '';
  }
};

var quickButtons = document.querySelectorAll('#chat-quick button');

for (var i = 0; i < quickButtons.length; i++) {
  quickButtons[i].onclick = function () {
    sendMessage(this.textContent);
  };
}

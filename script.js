// BOOT PROCESS
setTimeout(() => {
  document.getElementById("boot").style.display = "none";
  document.getElementById("lock").style.display = "flex";
}, 2000);

// UNLOCK
function unlock() {
  if (document.getElementById("password").value === "1234") {
    document.getElementById("lock").style.display = "none";
    document.getElementById("desktop").style.display = "block";
  } else {
    alert("Wrong Password");
  }
}

// START MENU
function toggleStart() {
  let menu = document.getElementById("startMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// DARK MODE
function toggleDark() {
  document.body.classList.toggle("dark");
}

// CLOCK
setInterval(() => {
  document.getElementById("clock").innerText =
    new Date().toLocaleTimeString();
}, 1000);

// OPEN APPS
function openApp(type) {
  let win = document.createElement("div");
  win.className = "window";

  if (type === "notes") {
    win.innerHTML = `
      <h3>Notes</h3>
      <textarea style="width:100%;height:100px;"></textarea>
      <button onclick="this.parentElement.remove()">Close</button>
    `;
  }

  if (type === "calc") {
    win.innerHTML = `
      <h3>Calculator</h3>
      <input id="calcInput">
      <button onclick="calculate()">=</button>
      <button onclick="this.parentElement.remove()">Close</button>
    `;
  }

  if (type === "browser") {
    win.innerHTML = `
      <h3>Browser</h3>
      <input id="url" placeholder="https://...">
      <button onclick="go()">Go</button>
      <iframe id="frame" style="width:100%;height:100px;"></iframe>
      <button onclick="this.parentElement.remove()">Close</button>
    `;
  }

  document.getElementById("desktop").appendChild(win);
}

function calculate() {
  let val = document.getElementById("calcInput").value;
  document.getElementById("calcInput").value = eval(val);
}

function go() {
  document.getElementById("frame").src =
    document.getElementById("url").value;
}
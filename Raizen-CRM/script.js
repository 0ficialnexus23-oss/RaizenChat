// 🔥 CONFIGURACIÓN FIREBASE (PEGÁ LA TUYA)
const firebaseConfig = {
  apiKey: "AIzaSyD9oM8N6YrbQn47XWKxllIgyRf10TpCNU4",
  authDomain: "raizenchat-68b77.firebaseapp.com",
  projectId: "raizenchat-68b77",
  storageBucket: "raizenchat-68b77.firebasestorage.app",
  messagingSenderId: "692057533688",
  appId: "1:692057533688:web:28b296c3b5ff4ca79f1f0d",
  measurementId: "G-SY28CG5NXF"
};

// INICIAR FIREBASE
firebase.initializeApp(firebaseConfig);

// BASE DE DATOS
const db = firebase.firestore();

// LOGIN
function login() {
  let user = document.getElementById("username").value;
  if (!user) return alert("Escribe tu nombre");

  localStorage.setItem("user", user);

  document.getElementById("login").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
}

// CAMBIAR SECCIONES
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

// ENVIAR MENSAJE
function sendMessage() {
  let msg = document.getElementById("msg").value;
  let user = localStorage.getItem("user");

  if (!msg) return;

  db.collection("messages").add({
    user: user,
    text: msg,
    deleted: false,
    createdAt: new Date()
  });

  document.getElementById("msg").value = "";
}

// RECIBIR MENSAJES EN TIEMPO REAL
db.collection("messages")
  .orderBy("createdAt")
  .onSnapshot(snapshot => {
    let box = document.getElementById("messages");
    box.innerHTML = "";

    snapshot.forEach(doc => {
      let data = doc.data();

      let div = document.createElement("div");
      div.className = "message";

      if (data.deleted) {
        div.textContent = "Mensaje eliminado";
      } else {
        div.textContent = data.user + ": " + data.text;
      }

      box.appendChild(div);
    });
  });

// BORRAR CHAT
function clearChat() {
  alert("Función avanzada luego 😤");
}
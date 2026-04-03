let hasKey = false;

function showMessage(text) {
  document.getElementById("message").textContent = text;
}

function updateInventory() {
  document.getElementById("inventory").textContent =
    hasKey ? "Inventory: 🗝️ Key" : "Inventory: Empty";
}

function changeImage(newSrc) {
  const img = document.getElementById("roomImage");

  img.style.opacity = 0;

  setTimeout(() => {
    img.src = newSrc;
    img.style.opacity = 1;
  }, 200);
}

function openDrawer() {
  if (!hasKey) {
    hasKey = true;
    updateInventory();
    showMessage("> You found a key!");

    changeImage("room-drawer-open.png");
  } else {
    showMessage("> Empty...");
  }
}

function openDrawer2() {
  showMessage("> Eww, you found a banana peel");
}

function clickDoor() {
  const isDark = document.body.classList.contains("dark-mode");

  if (isDark) {
    showMessage("> It's too dark to find the lock...");
    return;
  }

  if (hasKey) {
    showMessage("> You unlocked the door. You escaped 🎉");

    changeImage("room-door-open.png");
  } else {
    showMessage("> It's locked.");
  }
}

function openLaptop() {
  showMessage("> Booting...\n> Welcome to my projects.");
}

function readPoster() {
  showMessage("> 'No key lurking behind here..'");
}

function toggleLight() {
  const body = document.body;

  if (body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    showMessage("> Lights on.");
  } else {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    showMessage("> Lights off.");
  }
}
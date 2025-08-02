let prevMenuButton;
const menuIdToSectId = new Map([
  ["menu-but-home", "sec-home"],
  ["menu-but-doc-pro", "sec-doc-pro"],
  ["menu-but-about-me", "sec-about-me"]
]);

window.addEventListener("DOMContentLoaded", domLoadHandler);

function domLoadHandler() {
  let menuButtons = document.querySelectorAll("#menu-sect button")

  // Add button handlers. Let the first presented content be from the
  // first button
  prevMenuButton = menuButtons[0];
  for (let mbutton_i = 0; mbutton_i < menuButtons.length; mbutton_i++) {
    menuButtons[mbutton_i].addEventListener("click", menuSectHandler); 
  }

  document.getElementById("menu-toggle-mobile-but").addEventListener("click", menuMobileHandler);
  document.getElementById("style-toggle-but").addEventListener("click", styleButHandler)
  
}

function menuSectHandler(event) {
  // If the button that caused the event already is presented, do nothing
  let eventButton = event.srcElement;
  let mobileView = document.getElementById("menu-toggle-mobile-icon");

  if (mobileView.style["display"] != "none") {
    mobileView.innerText = "O";
    document.getElementById("menu-sect").style["display"] = "none";

    let layout = document.getElementById("layout-page")
    layout.classList.add("layout-main");
    layout.classList.remove("layout-menu");
    let mainSect = document.getElementsByTagName("main");
    mainSect[0].style["display"] = "block";

  }

  if (eventButton === prevMenuButton) {
    return;
  }

  // Hide previous section
  let sectSel = document.getElementById(menuIdToSectId.get(prevMenuButton.id));
  sectSel.style.setProperty("display", "none");
  // Display section related to button, update previous button
  sectSel = document.getElementById(menuIdToSectId.get(eventButton.id));
  sectSel.style.setProperty("display", "block");
  prevMenuButton = eventButton;
}

function menuMobileHandler(event) {
  let but = document.getElementById("menu-toggle-mobile-icon");
  let layout = document.getElementById("layout-page");
  let mainSect = document.getElementsByTagName("main");
  let mobileMenu = document.getElementById("menu-sect");
  
  if (but.innerText == "O") {
    but.innerText = "X";
    mainSect[0].style.setProperty("display", "none");
    layout.classList.add("layout-menu");
    layout.classList.remove("layout-main");
    mobileMenu.style.setProperty("display", "block");
  }
  else {
    but.innerText = "O";
    layout.classList.add("layout-main");
    layout.classList.remove("layout-menu");
    mobileMenu.style.setProperty("display", "none");
    mainSect[0].style.setProperty("display", "block");
  }
}

function styleButHandler(event) {
  let newStyleApplied = false;
  let headElements = document.head.children;

  for (let element_i = 0; element_i < headElements.length; element_i++) {
    if ((headElements[element_i].href !== undefined) && (headElements[element_i].href.includes("/css/newlook.css"))) {
      headElements[element_i].parentElement.removeChild(headElements[element_i]);
      newStyleApplied = true;
      break;
    }
  }

  if (!newStyleApplied) {
    let link = document.createElement("link");
    link.type = "text/css";
    link.rel = "stylesheet";
    link.href = "./css/newlook.css";
    document.head.appendChild(link);
  }

}


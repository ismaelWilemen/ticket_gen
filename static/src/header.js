let menu = document.getElementById("mobile-header-menu-container");
let dropdown = document.getElementById("mobile-dropdown-menu-container");
let header = document.getElementById("mobile-header-container")

menu.onclick = function () {
  menu.classList.toggle("open_menu");
  dropdown.classList.toggle("open_dropdown")
  header.classList.toggle("dropdown_dropped")
};

function showTab(id){

  let tabs = document.querySelectorAll('.tab');

  tabs.forEach(tab => {
    tab.style.display = "none";
  });

  document.getElementById(id).style.display = "block";
}
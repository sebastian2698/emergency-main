// ********** HOTSPOTS **********

window.addEventListener("DOMContentLoaded", () => {
  // --- Baghalen ---
  const hotspotBaghale = document.querySelector("#hotspotBaghale");
  if (hotspotBaghale) {
    hotspotBaghale.addEventListener("mouseover", mouseOverBaghale);
    hotspotBaghale.addEventListener("mouseout", mouseOutBaghale);
    hotspotBaghale.addEventListener("click", clickBaghale);
  }

  function mouseOverBaghale() {
    console.log("mouseOverBaghale");
    hotspotBaghale.style.fill = "blue";
  }

  function mouseOutBaghale() {
    console.log("mouseOutBaghale");
    hotspotBaghale.style.fill = "red";
  }

  function clickBaghale() {
    console.log("clickBaghale");
    document.querySelector(".info-text > h2").textContent = "Bag halen";
    document.querySelector(".placeholder").textContent = "Hvis du vil vinde din kats respekt og kærlighed, så er det vejen frem. Bag halen er kattens absolutte yndlingssted at blive aet og er du først begyndt, vil den aldrig have dig til at stoppe. Blev ved med at gøre dette og du bliver godt på vej til at blive en rigtig katte elsker. ";
    document.querySelector("#efficiency").innerHTML = "<h2>Fordel</h2><p>Katten løfter halen og spinder.Det er et kæmpe tillidstegn og dit bånd med din kat bliver forstærket</p>";
    document.querySelector("#requirement").innerHTML = "<h2>Ulempe</h2><p>Du risikerer at katten aldrig vil lade dig stoppe og at du aldrig nogensinde kommer op fra din stol igen.</p>";
    document.querySelector("#efficiency").classList.remove("hide");
    document.querySelector("#requirement").classList.remove("hide");
    document.querySelector("#efficiency").classList.add("fadeIn");
    document.querySelector("#requirement").classList.add("fadeIn");
    document.querySelector("#requirement").addEventListener("animationend", cleanup);
  }

  // --- Mave ---
  const hotspotMave = document.querySelector("#hotspotMave");
  if (hotspotMave) {
    hotspotMave.addEventListener("mouseover", mouseOverMave);
    hotspotMave.addEventListener("mouseout", mouseOutMave);
    hotspotMave.addEventListener("click", clickMave);
  }

  function mouseOverMave() {
    console.log("mouseOverMave");
    hotspotMave.style.fill = "blue";
  }

  function mouseOutMave() {
    console.log("mouseOutMave");
    hotspotMave.style.fill = "red";
  }

  function clickMave() {
    console.log("clickMave");
    document.querySelector(".info-text > h2").textContent = "Maven";
    document.querySelector(".placeholder").textContent = "Det er absolut no-go område. Maven er kattens mest sårbar område og kun erfarne kattemennesker der kan berøre dette område, når de har fået kattens accept.DU risikerer at katten bider dig eller kradser dig og du vil få svært ved at få kattens respekt.";
    document.querySelector("#efficiency").innerHTML = "<h2>Fordel</h2><p>Det kan være et sødt øjeblik, katten viser sårbarhed og afslappethed.</p>";
    document.querySelector("#requirement").innerHTML = "<h2>Ulempe</h2><p>Du risikerer et lynhurtigt angreb med klør og tænder og et sår på stoltheden og kan skade kattens selvtillid</p>";
    document.querySelector("#efficiency").classList.remove("hide");
    document.querySelector("#requirement").classList.remove("hide");
    document.querySelector("#efficiency").classList.add("fadeIn");
    document.querySelector("#requirement").classList.add("fadeIn");
    document.querySelector("#requirement").addEventListener("animationend", cleanup);
  }

  // --- Hoved ---
  const hotspotHoved = document.querySelector("#hotspotHoved");
  if (hotspotHoved) {
    hotspotHoved.addEventListener("mouseover", mouseOverHoved);
    hotspotHoved.addEventListener("mouseout", mouseOutHoved);
    hotspotHoved.addEventListener("click", clickHoved);
  }

  function mouseOverHoved() {
    console.log("mouseOverHoved");
    hotspotHoved.style.fill = "blue";
  }

  function mouseOutHoved() {
    console.log("mouseOutHoved");
    hotspotHoved.style.fill = "red";
  }

  function clickHoved() {
    console.log("clickHoved");
    document.querySelector(".info-text > h2").textContent = "Hoved";
    document.querySelector(".placeholder").textContent = "Det er et acceptabelt sted at ae sin kat. Det er ikke det dårligste område, men det er heller ikke det bedste. Hvis du vil vinde din kats kærlighed, skulle du måske overveje nogle andre metoder.";
    document.querySelector("#efficiency").innerHTML = "<h2>Fordel</h2><p>Et sikkert valg hvis du ikke kender katten så godt endnu, så er det godt sted at starte som nybegynder</p>";
    document.querySelector("#requirement").innerHTML = "<h2>Ulempe</h2><p>For meget nussepres kan gøre katten utilpas, især hvis du aer mod hårene.</p>                                         ";
    document.querySelector("#efficiency").classList.remove("hide");
    document.querySelector("#requirement").classList.remove("hide");
    document.querySelector("#efficiency").classList.add("fadeIn");
    document.querySelector("#requirement").classList.add("fadeIn");
    document.querySelector("#requirement").addEventListener("animationend", cleanup);
  }

  function cleanup() {
    console.log("cleanup");
    document.querySelector("#requirement").removeEventListener("animationend", cleanup);
    efficiency.classList.remove("fadeIn");
    requirement.classList.remove("fadeIn");
  }

  // ********** FORM LOGIK **********
  const form = document.querySelector("#webform");
  const dateOutput = document.querySelector("#date_output");
  const firstOutput = document.querySelector("#first_name_output");
  const lastOutput = document.querySelector("#last_name_output");
  const emailOutput = document.querySelector("#email_output");
  const telefonOutput = document.querySelector("#telefon_output");
  const termsOutput = document.querySelector("#terms_output");
  const adfaerdOutput = document.querySelector("#adfaerd_output");
  const kommentarOutput = document.querySelector("#kommentar_output");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    dateOutput.textContent = formData.get("date");
    firstOutput.textContent = formData.get("first_name");
    lastOutput.textContent = formData.get("last_name");
    emailOutput.textContent = formData.get("email");
    telefonOutput.textContent = formData.get("Telefonnummer");
    termsOutput.textContent = formData.get("accept_terms");
    const adfaerd = formData.getAll("adfærd");
    adfaerdOutput.textContent = adfaerd.join(", ") || "Ingen valgt";
    kommentarOutput.textContent = formData.get("kommentar") || "Ingen kommentar";

    form.reset();
  });
});

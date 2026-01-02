let drugData = {};
const drugSelect = document.getElementById("drugSelect");
const symptomSelect = document.getElementById("symptomSelect");
const checkBtn = document.getElementById("checkBtn");

const receipt = document.getElementById("receipt");
const drugNameDisplay = document.getElementById("drugNameDisplay");
const symptomDisplay = document.getElementById("symptomDisplay");
const resultText = document.getElementById("resultText");
const okBtn = document.getElementById("okBtn");

// Load drug data
fetch("drug.json")
  .then(res => res.json())
  .then(data => {
    drugData = data.drugs.sort((a,b)=> a.name.localeCompare(b.name));
    drugData.forEach(drug=>{
      const opt = document.createElement("option");
      opt.value = drug.name;
      opt.textContent = drug.name;
      drugSelect.appendChild(opt);
    });
  });

// Populate symptom dropdown
drugSelect.addEventListener("change", ()=>{
  symptomSelect.innerHTML = "<option value=''>Select symptom</option>";
  symptomSelect.disabled = true;
  checkBtn.disabled = true;

  const drug = drugData.find(d=>d.name===drugSelect.value);
  if(!drug) return;

  drug.side_effects.forEach(se=>{
    const opt = document.createElement("option");
    opt.value = se.symptom;
    opt.textContent = se.symptom;
    symptomSelect.appendChild(opt);
  });

  symptomSelect.disabled = false;
});

symptomSelect.addEventListener("change", ()=>{
  checkBtn.disabled = !symptomSelect.value;
});

// Show receipt only after selections + Check clicked
checkBtn.addEventListener("click", ()=>{
  const drug = drugData.find(d=>d.name===drugSelect.value);
  const effect = drug.side_effects.find(se=>se.symptom===symptomSelect.value);

  if(!drug || !effect){
    alert("Please select both a drug and a symptom.");
    return;
  }

  drugNameDisplay.textContent = drugSelect.value;
  symptomDisplay.textContent = symptomSelect.value;
  resultText.textContent = effect.action.replace(/_/g," ");

  receipt.style.display = "block"; // show receipt
});

// OK button hides receipt and resets
okBtn.addEventListener("click", ()=>{
  receipt.style.display = "none";  // hide receipt
  resetApp();
});

// Reset dropdowns
function resetApp(){
  drugSelect.value="";
  symptomSelect.innerHTML="<option value=''>Select symptom</option>";
  symptomSelect.disabled=true;
  checkBtn.disabled=true;
}

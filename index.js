document.addEventListener("DOMContentLoaded", function() {

    const submitbtn = document.getElementById("submitbtn");
    const input = document.getElementById("taskinput");
    const tablebody = document.getElementById("tablebody");
    const without = document.querySelector(".withoutentry");

    
    let editRow = null;

    
    function addTask(taskText) {
        const newRow = document.createElement("tr");
          without.parentElement.remove();
          
        newRow.innerHTML = `
            <td>${taskText}</td>
            <td>
                <button class="editbtn">Edit</button>
                <button class="dltbtn">Delete</button>
            </td>
        `;

        tablebody.appendChild(newRow);
    }

    
    submitbtn.addEventListener("click", function() {
        const finput = input.value.trim();

        if(finput === "") {
            input.style.border = "2px solid red";
            alert("Please enter a task before submitting!");
            return;
        }

        if(editRow) {
            
            editRow.children[0].textContent = finput;
            editRow = null; 
        } else {
            
            addTask(finput);
        }

        input.value = "";
        input.style.border = "";
        input.focus();
    });

    
    input.addEventListener("keydown", function(e) {
        if(e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submitbtn.click();
        }
    });

    
    tablebody.addEventListener("click", function(e) {

        
        if(e.target.classList.contains("dltbtn")) {
            e.target.closest("tr").remove();
            
            if(editRow === e.target.closest("tr")) 
                editRow = null;
        }

        
        if(e.target.classList.contains("editbtn")) {
            editRow = e.target.closest("tr");
            input.value = editRow.children[0].textContent;
            input.focus();
        }

    });

});

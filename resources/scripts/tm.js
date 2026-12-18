const pageNav = document.getElementById("nextPage")
if (pageNav) {
    pageNav.addEventListener('click', function() {
        alert("To The Next Page");
    });
}

const pageNavTm = document.getElementById("nextPageTM")
if (pageNavTm) {
    pageNavTm.addEventListener('click', function() {
        alert("To The Next Page");
    });
}

const form = document.getElementById('tmForm');
const output = document.getElementById('list');
const buttonEnter = document.getElementById('buttonA')

if(form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const formData = new FormData(form);
        const name = formData.get('name');
        const task = formData.get('task')

        const row = document.createElement('tr');

        const nameCell = document.createElement('td');
        nameCell.textContent = name;

        const taskCell = document.createElement('td');
        taskCell.textContent = task;

        row.append(nameCell, taskCell);
        output.append(row);

        form.reset();

        if (buttonEnter) {
            buttonEnter.textContent = 'Added';
            buttonEnter.disabled = 'true';

            setTimeout(() => {
                buttonEnter.textContent = 'Added To List';
                buttonEnter.disabled = false;
            }, 3000);
        }
    });
} 



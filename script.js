function loadMembers(){

    fetch('/members')

    .then(response=>response.json())

    .then(data=>{

        let container =
        document.getElementById(
        "teamContainer");

        container.innerHTML = "";

        data.forEach(member=>{

            let statusText =
            member[2] == 1
            ? "Available"
            : "Unavailable";

            let statusClass =
            member[2] == 1
            ? "available"
            : "unavailable";

            container.innerHTML += `

            <div class="card">

                <div class="avatar">
                    ${member[1][0]}
                </div>

                <div class="name">
                    ${member[1]}
                </div>

                <div class="status ${statusClass}">
                    ${statusText}
                </div>

                <button
                onclick="toggleStatus(${member[0]})">

                    Toggle Status

                </button>

            </div>

            `;
        });
    });
}

function toggleStatus(id){

    fetch(`/toggle/${id}`)

    .then(response=>response.json())

    .then(data=>{

        loadMembers();

    });
}

loadMembers();
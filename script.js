const apiUrl = "https://purple-locust-577578.hostingersite.com/requests";
const requestsDiv = document.getElementById("requests");

fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
        requestsDiv.innerHTML = "";

        // If API returns an array of requests
        data.forEach(request => {
            const card = document.createElement("div");
            card.classList.add("request-card");

            card.innerHTML = `
                <h3>Request #${request.id}</h3>
                <p><strong>Customer:</strong> ${request.customer_name}</p>
                <p><strong>Address:</strong> ${request.address}</p>
                <p><strong>Issue:</strong> ${request.issue_type}</p>
                <p><strong>Description:</strong> ${request.description}</p>
                <p><strong>Status:</strong> 
                    <span class="status ${request.status}">
                        ${request.status}
                    </span>
                </p>
                <p><small><strong>Created:</strong> ${new Date(request.created_at).toLocaleString()}</small></p>
            `;

            requestsDiv.appendChild(card);
        });
    })
    .catch(error => {
        requestsDiv.innerHTML = "<p>Failed to load service requests.</p>";
        console.error("Error:", error);
    });

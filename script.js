const API_BASE = "http://localhost/jobapp/api/";

document.addEventListener("DOMContentLoaded", () => {
    loadApplications();
    const form = document.getElementById("applicationForm");
    form.addEventListener("submit", submitApplication);
    const refreshBtn = document.getElementById("refreshBtn");
    refreshBtn.addEventListener("click", loadApplications);
});

async function submitApplication(event) {
    event.preventDefault();
    
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const position = document.getElementById("position").value;
    const skills = document.getElementById("skills").value;
    
    const formData = {
        name: name,
        email: email,
        phone: phone,
        position: position,
        skills: skills
    };
    
    try {
        const response = await fetch(API_BASE + "add_application.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        const messageDiv = document.getElementById("formMessage");
        
        if (result.success) {
            messageDiv.className = "message success";
            messageDiv.textContent = "Application submitted successfully";
            document.getElementById("applicationForm").reset();
            loadApplications();
        } else {
            messageDiv.className = "message error";
            messageDiv.textContent = "Submission failed";
        }
        
        setTimeout(() => {
            messageDiv.style.display = "none";
            messageDiv.className = "message";
        }, 3000);
        
    } catch (error) {
        console.error("Error:", error);
    }
}

async function loadApplications() {
    const container = document.getElementById("applicationsList");
    container.innerHTML = '<p class="loading">Loading applications...</p>';
    
    try {
        const response = await fetch(API_BASE + "get_applications.php");
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            displayApplications(data.data);
        } else {
            container.innerHTML = '<p class="no-data">No applications yet. Be the first to apply!</p>';
        }
    } catch (error) {
        console.error("Error:", error);
        container.innerHTML = '<p class="error">Failed to load applications</p>';
    }
}

function displayApplications(applications) {
    const container = document.getElementById("applicationsList");
    container.innerHTML = "";
    
    applications.forEach(app => {
        const card = document.createElement("div");
        card.className = "application-card";
        
        const date = new Date(app.applied_at).toLocaleDateString();
        
        card.innerHTML = `
            <h3>${escapeHtml(app.name)}</h3>
            <p><span class="label">Position:</span> ${escapeHtml(app.position)}</p>
            <p><span class="label">Email:</span> ${escapeHtml(app.email)}</p>
            <p><span class="label">Phone:</span> ${escapeHtml(app.phone)}</p>
            <p><span class="label">Skills:</span> ${escapeHtml(app.skills)}</p>
            <div class="date">Applied: ${date}</div>
        `;
        
        container.appendChild(card);
    });
}

function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}
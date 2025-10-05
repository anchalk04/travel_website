// Get modal element
var modal = document.getElementById("myModal");
// Get open modal button
var btn = document.getElementById("openModal");
// Get close button
var span = document.getElementsByClassName("close")[0];

// Open modal on button click
btn.onclick = function() {
    modal.style.display = "block";
}

// Close modal when the user clicks on <span> (x)
span.onclick = function() {
    modal.style.display = "none";
}

// Close modal when the user clicks anywhere outside of the modal
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
// Function to fetch AI-generated itinerary
async function generateItineraryUsingAI(userData) {
    const apiKey = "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"; // Replace with your OpenAI API key
    const endpoint = "https://api.openai.com/v1/completions";

    const prompt = `
    Create a travel itinerary for:
    Destination: ${userData.destination}
    Start Date: ${userData.startDate}
    End Date: ${userData.endDate}
    Travelling with: ${userData.group}
    Interests: ${userData.interests}
    Budget: ${userData.budget} INR

    Include daily plans with activities, places to visit, and suggestions tailored to the interests.
    `;

    const requestBody = {
        model: "text-davinci-003", // Use GPT-4 if available
        prompt: prompt,
        max_tokens: 500,
        temperature: 0.7,
    };

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`,
            },
            body: JSON.stringify(requestBody),
        });

        const data = await response.json();
        if (data.choices && data.choices[0].text) {
            return data.choices[0].text.trim();
        } else {
            throw new Error("Failed to generate itinerary.");
        }
    } catch (error) {
        console.error("Error generating itinerary:", error);
        alert("There was an issue generating your itinerary. Please try again.");
        return null;
    }
}

// Function to handle form submission
document.getElementById("travelForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    // Collect form data
    const userData = {
        destination: document.getElementById("destination").value,
        startDate: document.getElementById("startDate").value,
        endDate: document.getElementById("endDate").value,
        group: document.getElementById("group").value,
        interests: document.getElementById("interests").value,
        budget: document.getElementById("budget").value,
    };

    // Generate itinerary using AI
    const itinerary = await generateItineraryUsingAI(userData);

    // Display the generated itinerary
    if (itinerary) {
        displayItinerary(itinerary);
    }
});

// Function to display the AI-generated itinerary
function displayItinerary(itinerary) {
    const modalContent = document.querySelector(".modal-content");
    modalContent.innerHTML = `
        <span class="close">&times;</span>
        <h2>AI-Generated Itinerary</h2>
        <pre>${itinerary}</pre>
    `;

    // Open the modal
    const modal = document.getElementById("myModal");
    modal.style.display = "block";

    // Close modal logic
    const span = document.getElementsByClassName("close")[0];
    span.onclick = function () {
        modal.style.display = "none";
    };
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };
}

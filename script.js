const jobs = [
    {
        title: "Frontend Developer",
        company: "Tech Solutions",
        location: "Bangalore",
        salary: "₹4 - 6 LPA",
        category: "IT"
    },

    {
        title: "Python Developer",
        company: "CodeWorks",
        location: "Hyderabad",
        salary: "₹5 - 8 LPA",
        category: "IT"
    },

    {
        title: "Software Developer",
        company: "Innovate Technologies",
        location: "Chennai",
        salary: "₹4 - 7 LPA",
        category: "IT"
    },

    {
        title: "Web Developer",
        company: "Digital Works",
        location: "Bangalore",
        salary: "₹3 - 5 LPA",
        category: "IT"
    },

    {
        title: "Customer Support Executive",
        company: "Business Services",
        location: "Bangalore",
        salary: "₹2.5 - 4 LPA",
        category: "Non-IT"
    },

    {
        title: "Process Associate",
        company: "Global Services",
        location: "Hyderabad",
        salary: "₹2.5 - 4 LPA",
        category: "Non-IT"
    }
];


const jobContainer = document.getElementById("jobContainer");


function displayJobs(jobList) {

    jobContainer.innerHTML = "";

    if (jobList.length === 0) {
        jobContainer.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    jobList.forEach(function(job) {

        const jobCard = document.createElement("div");

        jobCard.className = "job-card";

        jobCard.innerHTML = `
            <h3>${job.title}</h3>
            <p>🏢 ${job.company}</p>
            <p>📍 ${job.location}</p>
            <p>💰 ${job.salary}</p>
            <p>💼 ${job.category}</p>

            <button onclick="applyJob('${job.title}')">
                Apply Now
            </button>
        `;

        jobContainer.appendChild(jobCard);
    });
}


displayJobs(jobs);


// Search Jobs

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function() {

    const jobSearch = document
        .getElementById("jobSearch")
        .value
        .toLowerCase();

    const locationSearch = document
        .getElementById("locationSearch")
        .value
        .toLowerCase();


    const filteredJobs = jobs.filter(function(job) {

        return (
            job.title.toLowerCase().includes(jobSearch) &&
            job.location.toLowerCase().includes(locationSearch)
        );

    });


    displayJobs(filteredJobs);
});


// Apply Job

function applyJob(jobTitle) {

    alert("You selected: " + jobTitle);
}


// Category Filter

function filterJobs(category) {

    if (category === "All") {

        displayJobs(jobs);

        return;
    }


    const filteredJobs = jobs.filter(function(job) {

        return job.category === category;

    });


    displayJobs(filteredJobs);
}


// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

});
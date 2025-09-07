document.addEventListener('DOMContentLoaded', () => {
    const analyzerForm = document.getElementById('analyzer-form');
    const resumeUploadInput = document.getElementById('resume-upload');
    const fileNameDisplay = document.getElementById('file-name');
    const resultsSection = document.getElementById('results-section');

    // 1. Handle file input change to display the chosen file name
    resumeUploadInput.addEventListener('change', () => {
        if (resumeUploadInput.files.length > 0) {
            // Get the first file and display its name
            fileNameDisplay.textContent = resumeUploadInput.files[0].name;
        } else {
            fileNameDisplay.textContent = 'No file chosen';
        }
    });

    // 2. Handle form submission
    analyzerForm.addEventListener('submit', (event) => {
        // Prevent the default form submission behavior (which reloads the page)
        event.preventDefault();

        // Optional: Show a loading state on the button
        const submitButton = analyzerForm.querySelector('.submit-btn');
        submitButton.textContent = 'Analyzing...';
        submitButton.disabled = true;

        // Simulate a delay for the analysis (e.g., 1.5 seconds)
        setTimeout(() => {
            // Show the results section
            resultsSection.classList.remove('hidden');

            // Restore the button to its original state
            submitButton.textContent = 'Analyze Resume';
            submitButton.disabled = false;
            
            // Scroll to the results smoothly
            resultsSection.scrollIntoView({ behavior: 'smooth' });
        }, 1500);
    });
});
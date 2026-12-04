
// NUR A&F GLOBALL Website JavaScript

// Automatically update the copyright year
const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.innerHTML =
        `&copy; ${new Date().getFullYear()} NUR A&F GLOBALL. All rights reserved.`;
}

// Display a welcome message in the browser console
console.log("Welcome to NUR A&F GLOBALL Digital and ICT Services!");

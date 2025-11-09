const colleges = [
{ name: "IIT Bombay", location: "India", rank: 3, fee: 20000, desc: "Top engineering institute with great placements.", img: "https://source.unsplash.com/400x300/?college" },
{ name: "NIT Trichy", location: "India", rank: 23, fee: 120000, desc: "Excellent academics and vibrant campus life.", img: "https://source.unsplash.com/401x301/?campus" },
{ name: "Global Business School", location: "Abroad", rank: 88, fee: 1500000, desc: "Renowned MBA college with global exposure.", img: "https://source.unsplash.com/402x302/?university" },
{ name: "IIM Ahmedabad", location: "India", rank: 2, fee: 2500000, desc: "Top-tier management institute with global ties.", img: "https://source.unsplash.com/403x303/?students" }
];

const collegeList = document.querySelector(".college-list");

function renderColleges(list) {
collegeList.innerHTML = "";
list.forEach(c => {
    const card = document.createElement("div");
    card.className = "college";
    card.innerHTML = `
    <img src="${c.img}" alt="${c.name}">
    <div class="college-info">
        <h3>${c.name}</h3>
        <p>${c.location} • Rank #${c.rank}</p>
        <p>${c.desc}</p>
    </div>
    <button onclick='viewCollege(${JSON.stringify(c)})'>View Details</button>
    `;
    collegeList.appendChild(card);
});
}

function filterColleges() {
const search = document.getElementById("searchInput").value.toLowerCase();
const loc = document.getElementById("locationFilter").value;
const rank = document.getElementById("rankFilter").value;
const filtered = colleges.filter(c => {
    return (loc === "all" || c.location === loc) &&
            (rank === "all" || c.rank <= parseInt(rank)) &&
            c.name.toLowerCase().includes(search);
});
renderColleges(filtered);
}

function viewCollege(c) {
document.getElementById("modalTitle").textContent = c.name;
document.getElementById("modalDesc").textContent = c.desc;
document.getElementById("modalLoc").textContent = c.location;
document.getElementById("modalRank").textContent = c.rank;
document.getElementById("modalFee").textContent = c.fee.toLocaleString();
document.getElementById("collegeModal").style.display = "flex";
}

function closeModal() {
document.getElementById("collegeModal").style.display = "none";
}

function scrollToSection(id) {
document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function openTest() {
alert("Aptitude Test feature coming soon!");
}

// Initial render
renderColleges(colleges);
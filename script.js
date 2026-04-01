// ============================================
// CONCEPT 1 — ARROW FUNCTIONS
// ============================================
// Old way of writing functions:
function oldAdd(a, b) {
    return a + b
}

// NEW way — Arrow function (used everywhere in React!)
const newAdd = (a, b) => a + b

// Arrow function with logic:
const greet = (name) => {
    let time = new Date().getHours()
    if (time < 12) return `Good Morning, ${name}! ☀️`
    if (time < 17) return `Good Afternoon, ${name}! 🌤️`
    return `Good Evening, ${name}! 🌙`
}

function runArrow() {
    let result1 = oldAdd(5, 3)
    let result2 = newAdd(5, 3)
    let result3 = greet("Jainam")

    // Template literals — use backticks `` instead of quotes
    // ${variable} puts variable inside a string
    document.getElementById("arrow-output").innerHTML = `
        Old function result: ${result1} <br>
        Arrow function result: ${result2} <br>
        Greeting: ${result3}
    `
}


// ============================================
// CONCEPT 2 — ARRAY METHODS
// ============================================
// These 3 methods are used in EVERY React project!

const students = [
    { name: "Jainam", marks: 92, city: "Surat" },
    { name: "Raj",    marks: 45, city: "Mumbai" },
    { name: "Priya",  marks: 78, city: "Surat" },
    { name: "Amit",   marks: 38, city: "Delhi" },
    { name: "Sara",   marks: 85, city: "Surat" }
]

// MAP — transform every item → returns NEW array
// "Give me all student names"
function runMap() {
    let names = students.map(student => student.name)
    // names = ["Jainam", "Raj", "Priya", "Amit", "Sara"]

    let marksDoubled = students.map(student => ({
        name: student.name,
        marks: student.marks * 2  // double everyone's marks!
    }))

    document.getElementById("array-output").innerHTML = `
        <b>map() — All names:</b> ${names.join(", ")} <br><br>
        <b>map() — Doubled marks:</b><br>
        ${marksDoubled.map(s => `${s.name}: ${s.marks}`).join("<br>")}
    `
}

// FILTER — keep only items that match condition
// "Give me only students who passed (marks > 50)"
function runFilter() {
    let passed = students.filter(student => student.marks > 50)
    let suratStudents = students.filter(s => s.city === "Surat")

    document.getElementById("array-output").innerHTML = `
        <b>filter() — Passed students:</b><br>
        ${passed.map(s => `${s.name}: ${s.marks}`).join("<br>")}
        <br><br>
        <b>filter() — Surat students:</b><br>
        ${suratStudents.map(s => s.name).join(", ")}
    `
}

// REDUCE — combine all items into ONE value
// "Give me total marks of all students"
function runReduce() {
    let totalMarks = students.reduce((total, student) => {
        return total + student.marks
    }, 0)  // 0 is starting value

    let average = totalMarks / students.length

    document.getElementById("array-output").innerHTML = `
        <b>reduce() — Total marks:</b> ${totalMarks} <br>
        <b>reduce() — Class average:</b> ${average.toFixed(1)}%
    `
}


// ============================================
// CONCEPT 3 — DESTRUCTURING
// ============================================
// Instead of writing object.name, object.age every time
// we can "unpack" values directly!

function runDestruct() {

    // Object destructuring
    const founder = {
        name: "Jainam",
        company: "Nexcred Solutions",
        city: "Surat",
        skills: ["Python", "Flask", "React"]
    }

    // OLD WAY:
    // let name = founder.name
    // let company = founder.company

    // NEW WAY — destructuring!
    const { name, company, city, skills } = founder

    // Array destructuring
    const [firstSkill, secondSkill] = skills

    // Destructuring in function parameters
    const introduce = ({ name, company }) => {
        return `Hi! I'm ${name}, founder of ${company}!`
    }

    document.getElementById("destruct-output").innerHTML = `
        <b>Object Destructuring:</b><br>
        Name: ${name} | Company: ${company} | City: ${city}
        <br><br>
        <b>Array Destructuring:</b><br>
        First skill: ${firstSkill} | Second skill: ${secondSkill}
        <br><br>
        <b>Function with Destructuring:</b><br>
        ${introduce(founder)}
    `
}


// ============================================
// CONCEPT 4 — PROMISES & ASYNC/AWAIT
// ============================================
// When you call an API, it takes time to respond.
// async/await lets you WAIT for it without freezing the page!

// Simulating a slow database call
const fakeDatabase = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ user: "Jainam", balance: "₹1,00,000" })
        }, 2000)  // pretend it takes 2 seconds
    })
}

async function runAsync() {
    let output = document.getElementById("async-output")
    output.innerHTML = "⏳ Loading from database..."

    // await WAITS for fakeDatabase() to finish
    // without freezing the browser!
    let data = await fakeDatabase()

    output.innerHTML = `
        ✅ Data loaded! <br>
        User: ${data.user} <br>
        Balance: ${data.balance}
    `
}


// ============================================
// CONCEPT 5 — FETCH API (MOST IMPORTANT!)
// ============================================
// This is how your startup frontend talks to backend!
// fetch() calls any API and gets real data back

async function fetchJoke() {
    let output = document.getElementById("fetch-output")
    output.innerHTML = "⏳ Fetching joke..."

    try {
        // Call a real joke API on the internet!
        let response = await fetch("https://official-joke-api.appspot.com/random_joke")

        // Convert response to JSON (JavaScript object)
        let data = await response.json()

        output.innerHTML = `
            😂 <b>Setup:</b> ${data.setup} <br><br>
            🥁 <b>Punchline:</b> ${data.punchline}
        `
    } catch (error) {
        output.innerHTML = `❌ Error: ${error.message}`
    }
}

async function fetchUser() {
    let output = document.getElementById("fetch-output")
    output.innerHTML = "⏳ Fetching user..."

    try {
        // Call a random user API
        let response = await fetch("https://randomuser.me/api/")
        let data = await response.json()
        let user = data.results[0]

        output.innerHTML = `
            👤 <b>Name:</b> ${user.name.first} ${user.name.last} <br>
            📧 <b>Email:</b> ${user.email} <br>
            🌍 <b>Country:</b> ${user.location.country} <br>
            🎂 <b>Age:</b> ${user.dob.age}
        `
    } catch (error) {
        output.innerHTML = `❌ Error: ${error.message}`
    }
}


// ============================================
// CONCEPT 6 — LOCAL STORAGE
// ============================================
// Save data in the browser permanently!
// Even after closing and reopening browser, data stays!
// Used in: shopping carts, user preferences, draft saving

function saveData() {
    let value = document.getElementById("saveInput").value

    if (!value) {
        document.getElementById("storage-output").innerHTML =
            "⚠️ Please type something first!"
        return
    }

    // Save to browser storage
    localStorage.setItem("myData", value)
    localStorage.setItem("savedAt", new Date().toLocaleTimeString())

    document.getElementById("storage-output").innerHTML =
        `✅ Saved: "${value}"`
}

function loadData() {
    // Get from browser storage
    let data = localStorage.getItem("myData")
    let time = localStorage.getItem("savedAt")

    if (!data) {
        document.getElementById("storage-output").innerHTML =
            "📭 Nothing saved yet!"
        return
    }

    document.getElementById("storage-output").innerHTML =
        `📂 Loaded: "${data}" (saved at ${time})`
}

function clearData() {
    localStorage.removeItem("myData")
    localStorage.removeItem("savedAt")
    document.getElementById("storage-output").innerHTML =
        "🗑️ Cleared!"
}


// ============================================
// BONUS — SPREAD OPERATOR & REST PARAMS
// ============================================
// These are used constantly in React!

// SPREAD — expand an array or object
const team1 = ["Jainam", "Raj"]
const team2 = ["Priya", "Sara"]
const fullTeam = [...team1, ...team2, "Amit"]
// fullTeam = ["Jainam", "Raj", "Priya", "Sara", "Amit"]

// Spread with objects (very common in React state!)
const oldProfile = { name: "Jainam", city: "Surat" }
const updatedProfile = { ...oldProfile, city: "Mumbai", role: "Founder" }
// updatedProfile = { name: "Jainam", city: "Mumbai", role: "Founder" }

console.log("Full team:", fullTeam)
console.log("Updated profile:", updatedProfile)
// Open F12 → Console tab to see these!
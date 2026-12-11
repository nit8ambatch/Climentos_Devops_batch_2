
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f7fb;
    color: #222;
}

.navbar {
    background: #102b50;
    color: white;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    color: #38bdf8;
}

.navbar ul {
    display: flex;
    list-style: none;
    gap: 25px;
}

.navbar a {
    color: white;
    text-decoration: none;
}

.navbar a:hover {
    color: #38bdf8;
}

.hero {
    background: linear-gradient(120deg, #102b50, #1765a5);
    color: white;
    text-align: center;
    padding: 110px 20px;
}

.hero h1 {
    font-size: 42px;
    margin-bottom: 20px;
}

.hero p {
    font-size: 18px;
    margin-bottom: 30px;
}

.btn {
    display: inline-block;
    background: #38bdf8;
    color: #102b50;
    padding: 14px 25px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

.section {
    padding: 65px 8%;
    text-align: center;
}

.section h2 {
    font-size: 30px;
    margin-bottom: 25px;
    color: #102b50;
}

.course-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
}

.course-card {
    background: white;
    width: 250px;
    padding: 30px 20px;
    border-radius: 10px;
    box-shadow: 0 3px 12px #00000015;
}

.course-card h3 {
    color: #1765a5;
    margin-bottom: 15px;
}

form {
    max-width: 450px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
}

input, select {
    padding: 14px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

button {
    background: #1765a5;
    color: white;
    padding: 14px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

footer {
    background: #102b50;
    color: white;
    text-align: center;
    padding: 20px;
}

@media (max-width: 600px) {
    .navbar {
        flex-direction: column;
        gap: 15px;
    }

    .navbar ul {
        gap: 12px;
        flex-wrap: wrap;
        justify-content: center;
    }

    .hero h1 {
        font-size: 30px;
    }
}

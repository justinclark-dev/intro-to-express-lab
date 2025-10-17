const express = require('express');
const app = express();

// routes
app.get('/', (req, res) => {
    res.send('home');
});

// 1. Be Polite, Greet the User
app.get('/greetings/:username', (req, res) => {
    const user = req.params.username;
    const msg = `Hello ${user}, welcome back to ${req.hostname}!`;
    res.send(msg);
});

// 2. Rolling the Dice
app.get('/roll/:numTimes', (req, res) => {
    const numTimes = req.params.numTimes;
    let msg;
    if (isNaN(numTimes)) {
        msg = `You must specify a number.`;
    } else {
        // "between 0 and the given number" <== assuming EXCLUSIVE of 0 and the number:
        randNum = Math.floor(Math.random() * (numTimes - 1)) + 1;
        msg = `You rolled a ${randNum}`;
    }
    res.send(msg);
});

// 3. I Want THAT One!
const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];

app.get('/collectibles/:index', (req, res) => {
    const index = req.params.index;
    let msg;
    if (index > collectibles.length - 1 || index < 0 || isNaN(index)) {
        msg = `This item is not yet in stock. Check back soon!`;
    } else {
        msg = `Product: ${collectibles[index].name}<br>Price: $${collectibles[index].price}`;
    }
    res.send(msg);
});

// 4. Filter Shoes by Query Parameters
const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];

app.get('/shoes', (req, res) => {
    const maxPrice  =    req.query.maxPrice;
    const minPrice  =    req.query.minPrice;
    const type      =    req.query.type;

    let msg = `<hr>`;
    let filteredShoes = [];
    // min-price: Excludes shoes below this price.
    if (minPrice !== '' && minPrice !== undefined) {
        filteredShoes = shoes.filter(shoe => shoe.price > minPrice); }
    // max-price: Excludes shoes above this price.
    else if (maxPrice !== '' && maxPrice !== undefined) {
        filteredShoes = shoes.filter(shoe => shoe.price < maxPrice); }
    // type: Shows only shoes of the specified type.
    else if (type !== '' && type !== undefined) {
        filteredShoes = shoes.filter(shoe => shoe.type === type); }
    // No parameters: Responds with the full list of shoes.
    else {
        filteredShoes = shoes
    }

    for (const shoe of filteredShoes) {
        msg += `Name: ${shoe.name}<br>Type: ${shoe.type}<br>Price: $${shoe.price}<hr>`;
    }
    res.send(msg);
});

// app
app.listen('3000', () => {
    console.log('listening on port 3000');
});
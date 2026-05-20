// Mock Search Results Database
const searchDatabase = {
    "google": [
        { title: "Google", url: "https://www.google.com", description: "Search the world's information, including webpages, images, videos and more. Google has many special features to help you find exactly what you're looking for." },
        { title: "Google Search - Wikipedia", url: "https://en.wikipedia.org/wiki/Google_Search", description: "Google Search is a search engine provided by Google. It is available to anyone who has a web browser and an internet connection. Google Search is the most-used search engine in the world." },
        { title: "Google - About", url: "https://about.google", description: "Learn more about Google's story, mission, and values. We're committed to making a positive impact on the world." },
        { title: "Google News", url: "https://news.google.com", description: "Get all the latest headlines from all the top news sources with Google News. Read coverage, watch videos, and explore related news." },
    ],
    "javascript": [
        { title: "JavaScript | MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", description: "JavaScript (JS) is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions." },
        { title: "JavaScript Tutorial - W3Schools", url: "https://www.w3schools.com/js/", description: "Well organized and easy to understand Web building tutorials with lots of examples of how to use JavaScript." },
        { title: "JavaScript.com", url: "https://www.javascript.com/", description: "JavaScript is the programming language of the Web. Learn JavaScript to make web pages interactive." },
    ],
    "python": [
        { title: "Welcome to Python.org", url: "https://www.python.org", description: "The official home of the Python Programming Language. Get started with Python tutorials, documentation, and community resources." },
        { title: "Python Tutorial - W3Schools", url: "https://www.w3schools.com/python/", description: "Well organized and easy to understand Web building tutorials with lots of examples of how to use Python." },
        { title: "Python Documentation", url: "https://docs.python.org/3/", description: "The official reference documentation for the Python programming language. Everything you need to know about Python." },
    ],
    "web development": [
        { title: "Web Development - MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn", description: "Learn Web Development from Mozilla. Get started with HTML, CSS, and JavaScript to build amazing websites." },
        { title: "The Odin Project", url: "https://www.theodinproject.com", description: "Free open source coding bootcamp focused on web development. Learn full-stack web development for free." },
        { title: "freeCodeCamp Web Development", url: "https://www.freecodecamp.org", description: "Learn web development, programming, data science and more. Free coding tutorials from freeCodeCamp." },
    ],
    "default": [
        { title: "Welcome to Google Search", url: "https://www.google.com", description: "Try searching for something to see results!" },
        { title: "Popular Searches", url: "#", description: "Search for topics that interest you - news, technology, weather, sports, and more." },
    ]
};

// Function to get search results
function getSearchResults(query) {
    if (!query || query.trim() === "") {
        return searchDatabase.default;
    }
    
    const lowerQuery = query.toLowerCase();
    
    // Check for exact matches
    for (const [key, results] of Object.entries(searchDatabase)) {
        if (key !== "default" && lowerQuery.includes(key)) {
            return results;
        }
    }
    
    // Return default results with query info
    return [
        { 
            title: `Search results for "${query}"`, 
            url: "https://www.google.com/search?q=" + encodeURIComponent(query), 
            description: `Results about "${query}". Try refining your search to find more specific information.` 
        },
        ...searchDatabase.default
    ];
}

// Mock user database
const users = {
    "user@gmail.com": { password: "password123", name: "Venug Kumar", email: "user@gmail.com" },
    "demo@gmail.com": { password: "demo", name: "Demo User", email: "demo@gmail.com" }
};

// User information
let currentUser = null;

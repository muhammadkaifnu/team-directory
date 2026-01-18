#!/usr/bin/env node

const http = require('http');

const employees = [
    {
        id: 1,
        firstName: "Sarah",
        lastName: "Anderson",
        role: "Senior Software Engineer",
        fullName: "Sarah Anderson"
    },
    {
        id: 2,
        firstName: "Michael",
        lastName: "Chen",
        role: "Product Manager",
        fullName: "Michael Chen"
    },
    {
        id: 3,
        firstName: "David",
        lastName: "Kim",
        role: "Frontend Engineer",
        fullName: "David Kim"
    },
    {
        id: 4,
        firstName: "Emily",
        lastName: "Rodriguez",
        role: "UX Designer",
        fullName: "Emily Rodriguez"
    },
    {
        id: 5,
        firstName: "James",
        lastName: "Thompson",
        role: "Backend Engineer",
        fullName: "James Thompson"
    }
];

const PORT = 8080;

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Handle GET requests to Employee.cfc
    if (req.url.includes('getAllEmployees') || req.url === '/Employee.cfc?method=getAllEmployees') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            success: true,
            data: employees,
            count: employees.length,
            message: "Employees retrieved successfully"
        }));
        return;
    }

    // Default response
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        success: false,
        message: 'Endpoint not found. Try: /Employee.cfc?method=getAllEmployees'
    }));
});

server.listen(PORT, () => {
    console.log(`\n✅ Mock API Server running on http://localhost:${PORT}`);
    console.log(`📍 Endpoint: http://localhost:${PORT}/Employee.cfc?method=getAllEmployees`);
    console.log(`\n🔄 This is a temporary mock server while CommandBox issues are resolved.`);
    console.log(`   Press Ctrl+C to stop\n`);
});

const fs = require('fs');

/**
 * Convert a number from given base to decimal
 * @param {string} value - The value in given base
 * @param {number} base - The base to convert from
 * @returns {number} - Decimal value
 */
function baseToDecimal(value, base) {
    const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
    let result = 0;
    let power = 0;
    
    for (let i = value.length - 1; i >= 0; i--) {
        const digitValue = digits.indexOf(value[i].toLowerCase());
        if (digitValue >= base || digitValue === -1) {
            throw new Error(`Invalid digit '${value[i]}' for base ${base}`);
        }
        result += digitValue * Math.pow(base, power);
        power++;
    }
    
    return result;
}

/**
 * Lagrange interpolation to find f(0) - the constant term
 * @param {Array} points - Array of [x, y] points
 * @returns {number} - The constant term (secret)
 */
function lagrangeInterpolation(points) {
    const n = points.length;
    let result = 0;
    
    // Calculate f(0) using Lagrange interpolation
    for (let i = 0; i < n; i++) {
        const xi = points[i][0];
        const yi = points[i][1];
        
        // Calculate the Lagrange basis polynomial Li(0)
        let li = 1;
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                const xj = points[j][0];
                li = li * (0 - xj) / (xi - xj);
            }
        }
        
        result += yi * li;
    }
    
    return Math.round(result);
}

/**
 * Main function to solve Shamir's Secret Sharing
 * @param {Object} jsonData - The input JSON data
 * @returns {number} - The secret (constant term)
 */
function solveShamirSecret(jsonData) {
    const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
    
    const n = data.keys.n;
    const k = data.keys.k;
    
    console.log(`n = ${n}, k = ${k}`);
    console.log(`Need ${k} points to reconstruct polynomial of degree ${k-1}`);
    
    // Extract and convert points
    const points = [];
    
    for (let i = 1; i <= n; i++) {
        if (data[i.toString()]) {
            const base = parseInt(data[i.toString()].base);
            const value = data[i.toString()].value;
            
            try {
                const decimalValue = baseToDecimal(value, base);
                points.push([i, decimalValue]);
                console.log(`Point ${i}: base ${base}, value "${value}" -> decimal ${decimalValue}`);
            } catch (error) {
                console.error(`Error processing point ${i}: ${error.message}`);
            }
        }
    }
    
    // We need at least k points
    if (points.length < k) {
        throw new Error(`Need at least ${k} points, but only have ${points.length}`);
    }
    
    // Use only the first k points for interpolation
    const selectedPoints = points.slice(0, k);
    console.log(`\nUsing first ${k} points for interpolation:`);
    selectedPoints.forEach(point => console.log(`(${point[0]}, ${point[1]})`));
    
    // Calculate the secret (constant term)
    const secret = lagrangeInterpolation(selectedPoints);
    
    console.log(`\nThe secret (constant term c) is: ${secret}`);
    
    return secret;
}

/**
 * Read JSON from file and solve
 * @param {string} filename - Path to JSON file
 * @returns {number|null} - The secret or null if error
 */
function solveFromFile(filename) {
    try {
        const jsonData = fs.readFileSync(filename, 'utf8');
        return solveShamirSecret(jsonData);
    } catch (error) {
        console.error(`Error reading file ${filename}: ${error.message}`);
        return null;
    }
}

// Test Case 1
const testCase1 = {
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": {
        "base": "10",
        "value": "4"
    },
    "2": {
        "base": "2",
        "value": "111"
    },
    "3": {
        "base": "10",
        "value": "12"
    },
    "6": {
        "base": "4",
        "value": "213"
    }
};

// Test Case 2
const testCase2 = {
    "keys": {
        "n": 10,
        "k": 7
    },
    "1": {
        "base": "6",
        "value": "13444211440455345511"
    },
    "2": {
        "base": "15",
        "value": "aed7015a346d635"
    },
    "3": {
        "base": "15",
        "value": "6aeeb69631c227c"
    },
    "4": {
        "base": "16",
        "value": "e1b5e05623d881f"
    },
    "5": {
        "base": "8",
        "value": "316034514573652620673"
    },
    "6": {
        "base": "3",
        "value": "2122212201122002221120200210011020220200"
    },
    "7": {
        "base": "3",
        "value": "20120221122211000100210021102001201112121"
    },
    "8": {
        "base": "6",
        "value": "20220554335330240002224253"
    },
    "9": {
        "base": "12",
        "value": "45153788322a1255483"
    },
    "10": {
        "base": "7",
        "value": "1101613130313526312514143"
    }
};

// Main execution
function main() {
    console.log("=== SHAMIR'S SECRET SHARING SOLVER ===\n");
    
    // Check if filename provided as command line argument
    const args = process.argv.slice(2);
    
    if (args.length > 0) {
        // Read from file
        console.log(`Reading from file: ${args[0]}`);
        const result = solveFromFile(args[0]);
        if (result !== null) {
            console.log(`\n🔐 FINAL SECRET: ${result}`);
        }
    } else {
        // Run test cases
        console.log("=== TEST CASE 1 ===");
        try {
            const result1 = solveShamirSecret(testCase1);
            console.log(`\n🔐 TEST CASE 1 SECRET: ${result1}`);
        } catch (error) {
            console.error(`❌ Error in Test Case 1: ${error.message}`);
        }

        console.log("\n" + "=".repeat(50) + "\n");

        console.log("=== TEST CASE 2 ===");
        try {
            const result2 = solveShamirSecret(testCase2);
            console.log(`\n🔐 TEST CASE 2 SECRET: ${result2}`);
        } catch (error) {
            console.error(`❌ Error in Test Case 2: ${error.message}`);
        }
    }
}

// Export functions for use as module
module.exports = {
    baseToDecimal,
    lagrangeInterpolation,
    solveShamirSecret,
    solveFromFile
};

// Run main function if this file is executed directly
if (require.main === module) {
    main();
}

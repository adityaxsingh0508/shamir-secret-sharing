# Shamir's Secret Sharing Solution

This repository contains a JavaScript implementation of Shamir's Secret Sharing using Lagrange Interpolation.

## Problem Description

Given a polynomial f(x) = ax² + bx + c, we need to find the constant term `c` using:
- Roots provided in JSON format with different bases
- Lagrange interpolation formula
- Minimum k points required to solve for coefficients

## Solution Approach

1. **Base Conversion**: Convert values from given bases (2-36) to decimal
2. **Point Extraction**: Extract (x, y) coordinates 
3. **Lagrange Interpolation**: Use mathematical formula to reconstruct polynomial
4. **Secret Recovery**: Calculate f(0) to get the constant term

## Test Results

### Test Case 1
- **Input**: n=4, k=3 with points in bases 10, 2, 10, 4
- **Secret**: `3`

### Test Case 2  
- **Input**: n=10, k=7 with points in various bases (3-16)
- **Secret**: `-6290016743746494464`

## How to Run

```bash

# **App Name**: Easy FD Calculator

## Core Features:

- Input Fields: Allow users to input the FD amount, interest rate, and period using Material UI input fields.
- Compounding Frequency Selection: Enable users to select the compounding frequency (e.g., quarterly, annually) using a Material UI select component.
- Calculation Logic: Calculate the maturity amount and total interest earned based on the user inputs.
- Maturity Projection: Allow a generative AI tool to project future rates for different investment amounts and suggest better terms. The AI tool will reason about likely and unlikely terms for particular rates, investment amounts, and other information available via public APIs.
- Result Display: Display the calculated maturity amount and total interest earned in a clear and readable format.
- Clear/Reset: Add a button to clear all input fields for a new calculation.

## Style Guidelines:

- Primary color: Light desaturated blue (#A7C4C4) for a calm, trustworthy feel.
- Background color: Very light desaturated blue (#F0F8FF) to provide a soft, clean backdrop.
- Accent color: Slightly darker, analogous blue (#84A1A1) for buttons and interactive elements.
- Font: 'PT Sans', a humanist sans-serif, for all text, headlines and body; provides a modern yet approachable feel.
- Use Material UI's grid system to create a clean and organized layout for input fields and results.
- Use simple, financial-themed icons from Material UI's icon library where appropriate.
- Subtle animations for the calculation and display of results to enhance the user experience.
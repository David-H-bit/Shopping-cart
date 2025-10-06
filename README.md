# Shopping Cart

![React](https://img.shields.io/badge/react-19.0.0-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/typescript-5.0.0-3178C6?style=flat&logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green)

A simple shopping cart application built with React and TypeScript. Created as a practice project for [The Odin Project](https://www.theodinproject.com/).

## Features

- Browse products fetched from a fake store API
- Add products to cart with automatic quantity tracking
- Adjust item quantities with increment/decrement controls
- Remove items from cart
- View real-time cart total and item count
- Sliding cart drawer interface

## Technologies Used

- React 19
- TypeScript
- React Icons
- Fake Store API

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/David-H-Bit/shopping-cart.git
cd Shopping-cart
npm install
```

## Usage

Start the development server:

```bash
npm run dev
```

## How It Works

The app uses the [Fake Store API](https://fakestoreapi.com/) to fetch product data. When users add items to their cart, the application tracks quantities automatically.

Cart state is managed using React hooks, with separate functions handling:
- Adding items to cart
- Increasing/decreasing quantities
- Removing items
- Calculating totals

## License

MIT 

## Acknowledgments

Project created as part of The Odin Project curriculum.
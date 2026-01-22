# Script.js Documentation

## Overview
`script.js` is a JavaScript file that implements various interactive functionalities for an HTML page, likely `exo_event.html`. It uses event listeners to manipulate DOM elements, demonstrating common web development techniques such as click events, mouse events, and keyboard events.

## Features

### 1. Footer Click Counter
- **Element**: Footer
- **Action**: Logs the number of clicks to the console.
- **Event**: Click

### 2. Navbar Toggle
- **Element**: Navbar toggler (hamburger menu)
- **Action**: Toggles the collapse class on the navbar header.
- **Event**: Click

### 3. First Card Edit Button
- **Element**: Edit button on the first card
- **Action**: Changes the text color of the card's paragraph to red.
- **Event**: Click

### 4. Second Card Edit Button
- **Element**: Edit button on the second card
- **Action**: Toggles the text color of the card's paragraph between green and default.
- **Event**: Click

### 5. Navbar Double-Click
- **Element**: Header (navbar)
- **Action**: Toggles the disabled state of the Bootstrap CSS link.
- **Event**: Double-click

### 6. Card View Button Hover
- **Element**: View buttons on all cards
- **Action**: Toggles the collapse class on the card's text and adjusts the image width to 20% or default.
- **Event**: Mouseover

### 7. Next Button
- **Element**: Secondary button (likely "Next")
- **Action**: Moves the last card to the front of the card container.
- **Event**: Click

### 8. Previous Button
- **Element**: Primary button (likely "Previous")
- **Action**: Moves the first card to the end of the card container.
- **Event**: Click

### 9. Logo Keypress
- **Element**: Navbar brand (logo)
- **Action**: Changes the body's CSS classes based on key presses:
  - 'a': Adds `col-4`
  - 'y': Adds `col-4` and `offset-md-4`
  - 'p': Adds `col-4` and `offset-md-8`
  - 'b': No change
- **Event**: Keypress

## Dependencies
- Assumes the presence of Bootstrap CSS and HTML structure with classes like `.card`, `.navbar-toggler`, etc.
- Requires `exo_event.html` or a similar HTML file with matching elements.

## Usage
Include `script.js` in your HTML file via a `<script>` tag. Ensure the HTML structure matches the selectors used in the script.

## Notes
This script is likely part of a learning exercise for JavaScript event handling and DOM manipulation.
# AI Book Recommender

A local-only personal book tracker and recommendation dashboard.

The app lets you save books you have read or plan to read, rate them, track yearly reading progress, and get recommendation ideas based on your genres, ratings, and notes.

## Features

- Add books with title, author, rating, genre, finished status, finish date, and notes.
- Track yearly reading goal progress.
- See reading stats: finished books, average rating, streak, and monthly pace.
- Get personalized book recommendations with match reasoning.
- Search, filter, and sort your reading log.
- Export your reading log to CSV.
- Stores data locally in your browser.

## How to Run

Open the app in a browser from the project folder:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Then visit:

```text
http://127.0.0.1:4173/
```

## Files

- `index.html` - app structure and interface.
- `styles.css` - visual design and responsive layout.
- `app.js` - book data, local storage, recommendations, stats, filters, and CSV export.

## Data Privacy

This is a local-only app. Your reading log is saved in your browser's local storage and is not sent to a server.

## Current Starter Library

The starter reading system includes books such as:

- Atomic Habits
- The Alchemist
- Rich Dad Poor Dad
- Deep Work
- Clean Code
- The Psychology of Money
- 1984
- To Kill a Mockingbird
- The Pragmatic Programmer
- Harry Potter and the Sorcerer's Stone

You can delete, filter, export, or add more books directly in the app.

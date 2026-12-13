# BookSphere

BookSphere is a small Angular app for finding books. Type a title or author and it searches the [Google Books API](https://developers.google.com/books) as you type. Click a result to add it to your favourites list, and remove it from there with the X.

![Screenshot](Screenshot%202024-02-17%20191010.png)

## How it works

- **Search:** `BooklistService` waits for typing to pause (300 ms), skips repeated terms, and clears the results when the box is empty. A failed request shows no results without stopping later searches.
- **Results:** each book card shows the cover, title, authors, publisher and publish date, and is a button you can reach with the keyboard.
- **Favourites:** `WishlistService` keeps the list in memory for the session and never adds the same title twice.

No API key is needed. Favourites are not saved between visits.

## Run it locally

You need Node.js 18 (18.13 or later) or Node.js 20, which Angular 17 supports. CI uses Node.js 20.

```bash
npm ci
npm start
```

Then open http://localhost:4200/. The page reloads when you change a source file.

## Build

```bash
npm run build
```

The build output goes to `dist/`.

## Tests

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

The tests use Karma and Jasmine. GitHub Actions builds the app and runs them on every push to `master` and on every pull request.

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.1.3.

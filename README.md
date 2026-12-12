# Reading Window

A browser reading tool for people who find dense text difficult to scan. It splits pasted text into passages, preserves the original word order, and offers adjustable text size, spacing, highlighting, and keyboard navigation.

## Run and test

Serve this folder with `python3 -m http.server 8080`, then open http://localhost:8080 in a recent browser. Run `node --test reader.test.mjs` with Node.js 22 or later.

Load the built-in library example, increase spacing, and move to the next passage. With focus on the passage, use the left and right arrow keys to navigate. The prototype processes plain text locally and does not store the pasted text.

## Devpost draft

**Theme:** Accessibility and education  
**Built with:** JavaScript, HTML, CSS

Lengthy notices and worksheets can be hard to follow when a reader loses their place. Reading Window presents each passage at a readable scale and lets a reader adjust its appearance without changing the words. The browser’s sentence segmenter finds natural breakpoints. Long sentences are split into smaller word groups when needed.

We verified the example, reader settings, keyboard navigation, and progress labels in the browser. Automated checks cover paragraph boundaries, long passages and empty input. The example is fictional. No external datasets or runtime dependencies are used. AI assistance was used to draft, implement and test the project.

# Chess Repertoire Trainer

A browser-based chess opening repertoire tool. Upload PGN files, study your lines, and drill them in practice mode — stored in your browser, with optional sync between devices through a private GitHub repository of your own.

## Features

- **Upload PGN courses** — import one or more PGN files as named repertoire courses
- **Study mode** — step through every line in a course with the board and move comments
- **Game analysis** — paste a PGN game to see where you deviated from your repertoire
- **Practice mode** — play your lines against the computer; select multiple courses to drill them together
- **Persistent storage** — courses are saved in your browser's IndexedDB and restored on reload
- **Sync (optional)** — keep courses in a private GitHub repository so your devices share them and a cleared browser gets them back
- **Local by default** — unless you turn on sync, your courses never leave your browser. The only outbound requests are the chess.js CDN script and, if you use them, sync (GitHub) and the Lichess game import

## Usage

Open `index.html` in any modern browser, or visit the hosted version at:
**https://bgenerowicz.github.io/chess-repertoire**

### Adding a course

1. Click the **+** button in the header
2. Give the course a name and choose which colour you are playing
3. Select a PGN file and click **Add Course**

### Sync between devices

1. Create an empty **private** GitHub repository, e.g. `chess-repertoire-data`
2. Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) for only that repository, with **Contents: Read and write**
3. In the **Courses** tab, enter the repository and token and click **Connect**. Repeat on each device

Courses sync when the page opens and whenever you add or remove one. On an iPhone, add the site to your Home Screen first and connect from there: it has its own storage, separate from Safari's.

### Practice mode

1. Go to the **Practice** tab in the left panel
2. Check one or more courses (all must be the same colour)
3. Click **Start** — the computer plays the opponent's moves, you play yours
4. A deviation ends the line and shows you the correct move

### Game analysis

Paste a game PGN into the text area on the left and click **Analyze** to see which moves matched your repertoire and where you went off-book.

## Running locally

No build step needed. Just open `index.html` directly in a browser, or serve the folder with any static file server:

```bash
npx serve .
# or
python3 -m http.server
```

## Tests

The logic (repertoire matching, explore mode, practice, board orientation, Lichess parsing) has a test suite that runs without a browser or network. It needs [Deno](https://deno.land):

```bash
./tests/run.sh          # all suites
./tests/run.sh explore  # only suites matching "explore"
./tests/run.sh -v       # print every assertion
```

## Development

The version shown in the header (`v23`) is bumped automatically by a git hook whenever
the app's source changes, so you can tell a fresh deploy from a cached page. Enable it
once per clone:

```bash
git config core.hooksPath .githooks
```

## Contributing

Bug reports and feature suggestions are welcome via [GitHub Issues](https://github.com/bgenerowicz/chess-repertoire/issues).
Pull requests are also welcome — please open an issue first to discuss larger changes.

## Tech stack

Plain HTML, CSS, and vanilla JavaScript. No frameworks, no build tools.
Chess logic uses [chess.js](https://github.com/jhlywa/chess.js), loaded from a CDN — the
only runtime dependency, so the page needs network access on first load.

## License

MIT — see [LICENSE](LICENSE).

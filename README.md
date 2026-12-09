# Store Manager (Windows and Mac)

Purchase, mapping, dispatch and return tracking with live net stock.
Password protected. Data is stored in a local file on the computer.

## Get the installers (no coding needed)
1. Create a free account at github.com and a new **private** repository.
2. Upload every file and folder from this project (including the hidden `.github` folder).
3. Open the repository's **Actions** tab. The "Build installers" run starts by itself (or press "Run workflow").
4. When it turns green (about 5 to 10 minutes), open the run and download the files under **Artifacts**:
   - `installer-windows-latest` contains the `.exe`
   - `installer-macos-latest` contains the `.dmg` files (use `arm64` for newer Macs, `x64` for older Intel Macs)

## First run
- **Windows:** if SmartScreen warns, choose More info, then Run anyway.
- **Mac:** the app is not signed. Right-click the app, choose Open, then Open again.

## Run on your own computer instead
Install Node.js, open a terminal in this folder, then run `npm install` and `npm start`.
To build an installer: `npm run dist` (the file appears in `dist/`).

## Excel/CSV import
- Purchase tab: first row must be headings. Columns recognised: item/product/description, qty/quantity, rate/price.
- Stock tab: columns recognised: name/product, unit, reorder/min, opening/stock.

## Backups
Settings tab: choose a folder (for example a Google Drive folder). A copy of the data is saved there after every change.

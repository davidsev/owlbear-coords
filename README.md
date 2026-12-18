# Coords

An [Owlbear Rodeo](https://www.owlbear.app/) extension to show the coordinates of the mouse.

Intended for extension developers to help debug geometry calculation etc.

## Installation

1. Go to [Owlbear Rodeo](https://www.owlbear.app/) and click "Add Extension" at the bottom of your profile
2. Add the url `https://owlbear-coords.davidsev.co.uk/manifest.json`
3. In your room click the `...` menu at the bottom left, and select "Extensions" to enable it

## Usage

Select the coords tool in the toolbar on the right (or press `C`), and a label showing the scene coordinates will
follow your cursor.

It only works while the tool is selected, as extensions can't track the cursor otherwise. The label disappears as soon
as you switch to another tool.

## Development

Requires Node 24.

```
npm install
npm run serve
```

Then add `http://localhost:8081/manifest.json` as an extension in Owlbear Rodeo.

`npm run build` makes a production build in `dist`, and `npm run typecheck` runs the type checker.

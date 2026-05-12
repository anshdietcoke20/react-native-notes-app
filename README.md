# Notes App (React Native + Expo)

A small notes app built using React Native with Expo. The project was made as a UI assignment, so the focus is mostly on layout, theme handling, responsive design and clean styling, and not on real data storage.

The app has two screens:

1. Notes Listing Screen
2. Note Editor Screen

There is no real navigation between them, both are just separate UIs as the assignment said.

## Screens

### View 1 – Notes Listing

A scrollable list of notes. Some things this screen does:

- Renders the notes through `FlatList`
- Each card shows the title, a short preview of the body, and a date
- Cards are wrapped in `Pressable` so they feel tappable
- A `TextInput` on top for searching/filtering the notes by title or content
- A toggle for switching the theme (dark / light / follow system focus)
- Tries to look like an actual notes app, with cards, spacing and a clear hierarchy

### View 2 – Note Editor

A screen for writing or editing a note.

- `TextInput` for the title
- Multiline `TextInput` for the body
- Wrapped inside `KeyboardAvoidingView` so the keyboard does not sit on top of the inputs
- `ImageBackground` is used in the top header section
- Two `Pressable` buttons, one for Save and one for Back
- The spacing stays okay when the keyboard opens up

## Tech / What was used

### React Native core components

- `View`
- `Text`
- `TextInput`
- `Pressable`
- `FlatList`
- `Switch`
- `ScrollView`
- `KeyboardAvoidingView`
- `ImageBackground`
- `SafeAreaView` (from `react-native-safe-area-context`)
- `StyleSheet` (with `create`, plus `compose` / `flatten` for combining styles)

### Hooks used

- `useState` for input value, theme toggle, note fields etc
- `useColorScheme()` to pick up the system theme automatically
- `useWindowDimensions()` for responsive sizing on phones and tablets
- `useEffect` where needed for small side effects

### Styling rules followed

- All styles are written with `StyleSheet.create()`
- Combined some styles using `StyleSheet.compose()` and `StyleSheet.flatten()` (mostly when one style was static and the other depended on the theme)
- Inline styles are kept very minimal, only used in places where the value depends fully on theme/state

## Theme handling

The app reads the device theme through `useColorScheme()`, and there is also a manual switch on the list screen so the user can override it. Colors for both modes are kept inside a single constants file so the screens just pick from one place instead of hardcoding hex values everywhere.

## Responsive layout

`useWindowDimensions()` is used to adjust padding, font sizes and card widths a bit when the screen is wider (like tablets). Nothing too fancy, just enough so the app does not look stretched on bigger screens.

## Folder structure

```
src/
  app/             expo-router entry
  screens/         NotesListScreen, NoteEditorScreen
  components/      NotesCard, SearchBar, PrimaryButton
  constants/       colors and dummy notes data
  types/           shared TS types
  utils/           small helpers (responsive sizing etc)
```

## Getting it running

You need Node and Expo CLI installed before this.

1. Install the deps

   ```bash
   npm install
   ```

2. Start the dev server

   ```bash
   npx expo start
   ```

3. Open the project in Expo Go, an Android emulator, an iOS simulator, or web. The options will show up in the terminal output.

## Demo video

> Add your demo video link here once recorded.

## Things added on top of the base requirements

A few small extras that were done while building:

- Theme constants kept in one file so both screens stay in sync
- Dummy notes list pulled into a separate constants file, makes it easy to swap with real data later
- Card styles compose a base style with a theme-aware style using `StyleSheet.compose`
- Responsive paddings and font sizes for tablet width
- Empty state text when search returns no result

## Notes for the reviewer

- There is no real persistence, the notes are just dummy data for now
- No actual navigation between the two screens, as the assignment said it is not needed
- The whole point was the UI quality, so most of the effort went into spacing, typography and the theme behaviour

## Submission checklist

- [x] Public GitHub repo
- [ ] Demo video link added in README
- [x] Components and hooks mentioned (see sections above)
- [x] Extra UI improvements mentioned

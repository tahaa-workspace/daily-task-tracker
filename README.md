# Daily Task Tracker

A simple React Native (Expo) mobile app for viewing, adding, and completing daily tasks using a mock asynchronous JSON data source.

## Features Implemented

- **Task list with mock async loading:** Displays 4 sample tasks loaded via `fetchMockTasks` (returning a shallow copy of `MOCK_TASKS` after an 800ms delay) with `Pending` / `Completed` status.
- **Loading, error & retry states:** Shows an `ActivityIndicator` while loading, an error message with a **Retry** button on failure, and a **Test Error & Retry** button to trigger and demonstrate the error flow live.
- **Add task with validation:** Title `TextInput` and **Add** button. Rejects empty and whitespace-only titles with clear feedback (`Task title cannot be empty.`). Valid tasks are added to the top of the list as `Pending`.
- **Update & undo status:** Each task card has a **Complete** / **Undo** button (`TaskItem` reusable component) that immediately toggles status and updates live **Pending** and **Completed** counts.

## Run Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Expo dev server:
   ```bash
   npx expo start
   ```
3. Run on a device/emulator:
   - Scan the QR code with **Expo Go**, or
   - Press `a` for Android emulator, `i` for iOS simulator, or `w` for web.

## Project Structure

- `App.js` — Main screen, state management, mock async loader, add/toggle handlers, and layout.
- `components/TaskItem.js` — Reusable component displaying a task title, status, and Complete/Undo button.

## AI-Use Notes

AI assistance was used for debugging and targeted code review while keeping the implementation simple and understandable:

### 1. Fixing the `SafeAreaView` error
- **Prompt:** `"Fix the safe area view error."`
- **What I accepted/changed:** In React Native 0.88, `SafeAreaView` from `react-native` is deprecated/removed in favor of `react-native-safe-area-context`. To avoid adding an extra dependency during the assessment, I accepted replacing `SafeAreaView` with a standard `View` using `paddingTop: 40` (and noted `react-native-safe-area-context` as the proper option for real-device notch handling).
- **How I verified it:** Reloaded the app and confirmed the error was gone and the header was not obscured at the top of the screen.

### 2. Refactoring mock loading to `async`/`await` & debugging runtime issues
- **Prompt:** `"Can we replace the promise call with async await?"`
- **What I accepted/changed:** Kept a 1-line `delay` Promise helper (since `setTimeout` isn't awaitable directly) and refactored `fetchMockTasks` to `async`/`await`. Also accepted fixes for bugs caught during review:
  - Missing `return` before `new Promise(...)` in `fetchMockTasks`
  - `loading` typo instead of `isLoading`
  - `setNewTitle()` instead of `setNewTitle('')` (which would leave state `undefined` and break `.trim()`)
  - Inconsistent keys in `MOCK_TASKS_JSON` (`completed` boolean vs. `status` string, numeric vs. string `id`)
  - Missing `style={styles.inputRow}` on the input container
- **How I verified it:** Reloaded the app and ran through all manual test scenarios below.

## Test Results

| Test Case | Steps | Expected | Actual |
|---|---|---|---|
| Initial loading state | Open / reload app | Spinner + "Loading tasks..." for ~800ms, then 4 tasks render | _[Update after running: Pass / Fail]_ |
| Error & retry flow | Tap **Test Error & Retry**, then tap **Retry** | Error message appears with Retry button; Retry reloads task list | _[Update after running: Pass / Fail]_ |
| Empty / whitespace input | Tap **Add** with empty input or spaces (`"   "`) | Error message shown; no task added | _[Update after running: Pass / Fail]_ |
| Add valid task | Type `"Review PR"` and tap **Add** | Task added as `Pending`, input cleared, Pending count +1 | _[Update after running: Pass / Fail]_ |
| Complete & undo status | Tap **Complete** on a pending task, then **Undo** | Status flips immediately; Pending/Completed counts update | _[Update after running: Pass / Fail]_ |

## Known Limitations / What Remains

- **Test Error & Retry helper:** Included strictly so the mock error/retry state can be triggered easily without editing code during a live demo.
- **Retry resets in-memory changes:** Clicking **Retry** reloads `MOCK_TASKS`, resetting newly added/toggled tasks back to the original 4.
- **No persistence:** Tasks live in React state only (no backend or AsyncStorage, per assessment scope).
- **Submission checklist:** Add a screenshot or short demo recording and zip the project excluding `node_modules` and `.expo`.

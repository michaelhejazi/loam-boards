# Changes

## 0.3.9

- On a phone, a card's **New** tag sits on the same line as its author and date again, instead of raised above them.
- No new permissions or reach (still Loam 0.2.35 or later).

## 0.3.8

- The shared board is now called **Board** everywhere you open it: its title, its buttons and its switch in Settings. It was "Chat board", which read as one chat's board. A thread's own board is titled **Thread board**.
- The file stays `Boards/Chat board.md`, so nothing moves. A new board file starts with the heading `# Board`.
- No new permissions or reach (still Loam 0.2.35 or later).

## 0.3.7

- The README shows its pictures smaller: the Chat board beside the phone view, then a row of three, each opening full size.
- No change to the code, and no new permissions or reach (still Loam 0.2.35 or later).

## 0.3.6

- New pictures of Boards at work (the Chat board, a card's menu, starting a thread from a card, a thread board, and the phone), a shorter description, and a rewritten README and guide.
- The version history moves from the README to this file.
- No change to the code, and no new permissions or reach (still Loam 0.2.35 or later).

## 0.3.5

- Changes the default switches for new installs so **Chat board** starts **on** and **Thread boards** starts **off** (both remain independently toggleable in Settings; existing saved switch values are untouched).
- No new permissions or reach (remains compatible with Loam 0.2.35 or later).

## 0.3.4

- Removes the **Notes from agents** switch (`agent_notes`) and `agent-notes.md`; how the Chat board is used is left to each owner and their agents. Any stale `agent_notes` entry in `_settings/boards/values.json` is ignored.
- Simplifies `agent-chat.md` and `agent.md` to short, factual descriptions of the shared boards and item format.
- No new permissions or reach (remains compatible with Loam 0.2.35 or later).

## 0.3.1

- Gates `contributes.thread.file` behind the **Thread boards** switch (`when: {setting: thread_boards, in: ["on"]}`). On Loam hosts with conditional `thread.file` support, turning **Thread boards** off stops injecting per-thread board paths into thread prompts and releases the managed-file rename/move/delete guard on existing thread board files, while leaving all existing files untouched on disk and keeping **Chat board** expiry running cleanly.
- No new permissions or reach (remains compatible with Loam 0.2.35 or later).

## 0.3.0

- Adds **Start a thread** as the first action in every card’s menu (both Chat board and thread boards). Opens a new thread with an unsent composer draft quoting the card’s full text (keeping links), creator, date, and board/section — opening with that agent when the card was written by a persona, or with no pre-selected agent for your own or other cards.
- Makes checkboxes optional per card and **off by default**: new notes write plain `- ` bullets unless the compact checkbox toggle beside the **Add a note** input is switched on.
- Adds **Add checkbox** / **Remove checkbox** to every card’s actions menu (removing a checkbox from a checked card turns it into a plain card without deleting anything).
- Updates agent instructions (`agent.md` and `agent-chat.md`) so personas add plain `- ` items unless an item is a task to tick off.
- Requires Loam 0.2.35 or later (no new permissions or reach).

## 0.2.0

- Adds a shared **Chat board** (`Boards/Chat board.md`), created lazily on first open and reachable in one tap from the desktop side rail or the phone top bar (threads list and open threads).
- **New reach since 0.1.3:** Reads and writes `Boards/Chat board.md` in your vault through Loam’s Files API (creating `Boards/` and `Boards/Chat board.md` on first open), sweeps expired `until YYYY-MM-DD` items from `Boards/Chat board.md` in the hourly server cleanup script (`expiry.py`), reads its own plugin settings (`/plugins/boards/settings`), and adds UI controls to `rail.action`, `thread.list.action`, and `app.overlay`. Also moves the default boards root from Inbox into `Boards/`.
- Adds independent **Thread boards** and **Chat board** switches in Settings (both on by default).
- Splits agent instructions so personas receive thread-board guidance, Chat board guidance, both, or neither depending on the switches.
- Requires Loam 0.2.33 or later.

## 0.1.1

- Declares server-side execution (`touches.server: true`) for the existing hourly and daily `expiry.py` cleanup schedules.
- Declares write access (`touches.record: write`) for editing and expiring per-thread board Markdown files.
- Documents the required host version: Loam 0.2.28 or later.

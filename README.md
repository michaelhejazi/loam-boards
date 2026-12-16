# Boards

Keep notes and next steps as cards or Markdown — beside each thread, on one shared **Chat board** for quick thoughts, or both.

- **Thread boards:** Open **Board** (or **Thread board** when both are on) in a thread’s header to view cards tied to that conversation. Choose **Add a note** (plain by default, with a small checkbox toggle when it’s a task), select a card’s text to edit it, or use its menu to start a new thread from the card, add or remove its checkbox, move it to another section, set an expiry date, or remove it.
- **Chat board:** Open one shared board from anywhere in Chats — from the side rail on desktop or the top bar on phone (from the threads list or inside any thread) — as an overlay over what you are looking at. Closing it puts you right back where you were.
- **Notes from agents:** Agents can leave you notes on the Chat board under `## From the agents · urgent`, `## From the agents · important`, or `## From the agents · other`, with an expiry date so old notes clear themselves. Turn **Notes from agents** off if you would rather keep the Chat board to yourself.
- **Independent switches:** Turn **Thread boards**, **Chat board**, and **Notes from agents** on or off in **Settings → Plugins → Boards**. Turning a switch off hides its controls or stops agent guidance and leaves every board file untouched; turning it back on brings everything back. (If you turn **Chat board** off, turn **Notes from agents** off too.)
- **Open in Files:** Opens the underlying Markdown file (`Boards/<Thread> — board.md` or `Boards/Chat board.md`) in Files.

Requires Loam 0.2.35 or later (which provides optional-agent `chat.draft` alongside `rail.action`, `thread.list.action`, switch settings, conditional `agent.prompt`, `thread.file`, thread header controls, and Markdown editing slots). Each thread owns its file; `Boards/Chat board.md` is created on first open with `# Chat board` and standard vault frontmatter. The hourly schedule removes cards after their explicit expiry date across thread boards and the Chat board. General also clears dated entries older than 14 days on a daily schedule. Imported historical lines can be retained by their content digest in the plugin data folder. The card editor and file projection are adapted from Loam under the GNU Affero General Public License, version 3. See LICENSE at the repository root.

## What changed in 0.3.3

- Adds a **Notes from agents** switch (`agent_notes`, on by default) in **Settings → Plugins → Boards**, paired with conditional persona guidance (`agent-notes.md`). While on, agents are told they can leave you a note on `Boards/Chat board.md` under `## From the agents · urgent`, `## From the agents · important`, or `## From the agents · other` (creating the file or heading if missing) with an `until` date so Boards sweeps it automatically. While off, agents are told nothing about leaving notes on the Chat board.
- Because Loam evaluates one setting per conditional `agent.prompt`, turn **Notes from agents** off too if you turn **Chat board** off.
- No new permissions or reach (remains compatible with Loam 0.2.35 or later).

## What changed in 0.3.1

- Gates `contributes.thread.file` behind the **Thread boards** switch (`when: {setting: thread_boards, in: ["on"]}`). On Loam hosts with conditional `thread.file` support, turning **Thread boards** off stops injecting per-thread board paths into thread prompts and releases the managed-file rename/move/delete guard on existing thread board files, while leaving all existing files untouched on disk and keeping **Chat board** expiry running cleanly.
- No new permissions or reach (remains compatible with Loam 0.2.35 or later).

## What changed in 0.3.0

- Adds **Start a thread** as the first action in every card’s menu (both Chat board and thread boards). Opens a new thread with an unsent composer draft quoting the card’s full text (keeping links), creator, date, and board/section — opening with that agent when the card was written by a persona, or with no pre-selected agent for your own or other cards.
- Makes checkboxes optional per card and **off by default**: new notes write plain `- ` bullets unless the compact checkbox toggle beside the **Add a note** input is switched on.
- Adds **Add checkbox** / **Remove checkbox** to every card’s actions menu (removing a checkbox from a checked card turns it into a plain card without deleting anything).
- Updates agent instructions (`agent.md` and `agent-chat.md`) so personas add plain `- ` items unless an item is a task to tick off.
- Requires Loam 0.2.35 or later (no new permissions or reach).

## What changed in 0.2.0

- Adds a shared **Chat board** (`Boards/Chat board.md`), created lazily on first open and reachable in one tap from the desktop side rail or the phone top bar (threads list and open threads).
- **New reach since 0.1.3:** Reads and writes `Boards/Chat board.md` in your vault through Loam’s Files API (creating `Boards/` and `Boards/Chat board.md` on first open), sweeps expired `until YYYY-MM-DD` items from `Boards/Chat board.md` in the hourly server cleanup script (`expiry.py`), reads its own plugin settings (`/plugins/boards/settings`), and adds UI controls to `rail.action`, `thread.list.action`, and `app.overlay`. Also moves the default boards root from Inbox into `Boards/`.
- Adds independent **Thread boards** and **Chat board** switches in Settings (both on by default).
- Splits agent instructions so personas receive thread-board guidance, Chat board guidance, both, or neither depending on the switches.
- Requires Loam 0.2.33 or later.

## What changed in 0.1.1

- Declares server-side execution (`touches.server: true`) for the existing hourly and daily `expiry.py` cleanup schedules.
- Declares write access (`touches.record: write`) for editing and expiring per-thread board Markdown files.
- Documents the required host version: Loam 0.2.28 or later.

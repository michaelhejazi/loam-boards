---
id: boards
name: Boards
version: 0.3.9
author: Michael Hejazi
api: 0
kind: [extension]
places: [rail.action, thread.list.action, thread.header.action, app.overlay, files.viewer]
icon: assets/icon.webp
description: "A board you share with your agents: jot notes and tasks as cards, see what they add, and start a thread from any card."
screenshots:
  - src: assets/shots/chat-board.webp
    src_dark: assets/shots/chat-board-dark.webp
    caption: "One board for quick thoughts, open from anywhere in Chats"
  - src: assets/shots/card-menu.webp
    src_dark: assets/shots/card-menu-dark.webp
    caption: "Every card has a menu: start a thread, move it, set an expiry"
  - src: assets/shots/start-thread.webp
    src_dark: assets/shots/start-thread-dark.webp
    caption: "Start a thread from a card and it arrives quoted in your draft"
  - src: assets/shots/thread-board.webp
    src_dark: assets/shots/thread-board-dark.webp
    caption: "Turn on Thread boards to keep a board beside each conversation"
  - src: assets/shots/phone.webp
    src_dark: assets/shots/phone-dark.webp
    caption: "The same board on your phone"
touches:
  record: write
  memory: none
  server: true
contributes:
  settings.entry:
    - key: thread_boards
      label: Thread boards
      note: Keep a board in each thread’s header. Turning this off hides the button and keeps your board files untouched.
      choices: ["on", "off"]
      default: "off"
      control: switch
    - key: chat_board
      label: Board
      note: Keep one shared board for quick thoughts, reachable from anywhere in Chats.
      choices: ["on", "off"]
      default: "on"
      control: switch
  vault.folder:
    - path: Boards
      when:
        setting: chat_board
        in: ["on"]
  thread.file:
    - label: board
      suffix: " — board"
      initial: "# {title} — board"
      when:
        setting: thread_boards
        in: ["on"]
  schedule.kind:
    - name: expire
      calendar: "*-*-* *:23:00"
      run: python3 expiry.py
    - name: general-expiry
      calendar: "*-*-* 08:17:00 UTC"
      run: python3 expiry.py --general
  agent.prompt:
    - file: agent.md
      when:
        setting: thread_boards
        in: ["on"]
    - file: agent-chat.md
      when:
        setting: chat_board
        in: ["on"]
---
One place to put a thought before it slips: a note, a task, an idea for later. Your agents can put things there too, and you see what is new the next time you open it. Every board is a plain Markdown file in your vault.

## What you can do

- **Keep one shared board.** Open **Board** from the side rail on a computer, or from the top bar on a phone. It opens over whatever you are looking at, and closing it puts you right back.
- **Add a note in one tap.** Notes are plain by default. Switch on the small checkbox beside **Add a note** when it is a task you want to tick off.
- **See what your agents added.** Their cards carry their name and a **New** mark until you press **Mark seen**.
- **Start a thread from a card.** Choose **Start a thread** in a card’s menu and a new chat opens with the card quoted in your draft, ready to send.
- **Keep it tidy.** Move a card to another list, add or remove its checkbox, or give it an expiry date. Boards removes it after that day.
- **Keep a board beside a thread.** Turn on **Thread boards** and every thread gets its own **Board** button, for notes that belong to that conversation.
- **Edit it as Markdown.** **Open in Files** shows the same board as a Markdown file.

## How to use it

1. Open **Board** and write your first note under **Add a note**.
2. Use a card’s menu to start a thread from it, move it, or set an expiry.
3. Turn **Board** and **Thread boards** on or off below. Turning either one off hides its buttons and leaves your board files as they are.

Nothing leaves your server. Boards keeps its files in a `Boards` folder in your vault, and a small program removes expired cards once an hour.

---

## Technical details

Thread boards read and save each thread’s Markdown using the revision returned when opened. The shared board (**Board**) is an ordinary vault Markdown file at `Boards/Chat board.md`, created on first open with `# Board` (older files keep `# Chat board`, read as the same title) and standard vault frontmatter, and read/saved with revision checks through Files. Conflicting edits stay in the tab for recovery. Scheduled cleanup scripts (`expiry.py`) run on the server to remove expired items from thread boards and the Chat board, and aged dated lines from the General board. Persona guidance follows the plugin’s switches: `agent.md` when `thread_boards` is `on` and `agent-chat.md` when `chat_board` is `on`. Requires Loam 0.2.35 or later (for optional-agent `chat.draft`, alongside `rail.action`, `thread.list.action`, settings switches, conditional `agent.prompt`, `thread.file`, thread header controls, and Markdown editing slots); on Loam hosts supporting conditional `thread.file`, turning off **Thread boards** also omits per-thread board paths from thread prompts and releases the managed-file rename/move/delete guard on existing thread board files while keeping them untouched on disk.

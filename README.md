# Boards

<!-- loam:hero -->
**A board you share with your agents: jot notes and tasks as cards, see what they add, and start a thread from any card.**
<!-- /loam:hero -->

A plugin for [Loam](https://github.com/loamhq/loam). Boards gives you one
place to put a thought before it slips: a note, a task, an idea for later.
Your agents can put things there too, and you see what is new the next time
you open it. Every board is a plain Markdown file in your vault.

<!-- loam:gallery -->
<p>
  <a href="assets/shots/chat-board.webp"><img src="assets/shots/chat-board.webp" width="75%" alt="The Chat board, open over Chats"></a>
  <a href="assets/shots/phone.webp"><img src="assets/shots/phone.webp" width="23%" alt="The same board on a phone"></a>
</p>

*One board for quick thoughts, open from anywhere in Chats, on your computer and your phone.*

<p>
  <a href="assets/shots/card-menu.webp"><img src="assets/shots/card-menu.webp" width="32%" alt="A card's menu: start a thread, move it, set an expiry"></a>
  <a href="assets/shots/start-thread.webp"><img src="assets/shots/start-thread.webp" width="32%" alt="Starting a thread from a card, quoted in your draft"></a>
  <a href="assets/shots/thread-board.webp"><img src="assets/shots/thread-board.webp" width="32%" alt="A thread board beside its conversation"></a>
</p>

*Every card has a menu. Start a thread from a card and it arrives quoted in your draft. Turn on Thread boards to keep a board beside each conversation.*
<!-- /loam:gallery -->

## What you can do

- **Keep one Chat board.** Open **Board** from the side rail on a computer, or
  from the top bar on a phone. It opens over whatever you are looking at, and
  closing it puts you right back.
- **Add a note in one tap.** Notes are plain by default. Switch on the small
  checkbox beside **Add a note** when it is a task you want to tick off.
- **See what your agents added.** Their cards carry their name and a **New**
  mark until you press **Mark seen**.
- **Start a thread from a card.** Choose **Start a thread** in a card's menu
  and a new chat opens with the card quoted in your draft, ready to send. If
  an agent wrote the card, the thread opens with that agent.
- **Keep it tidy.** Move a card to another list, add or remove its checkbox,
  or give it an expiry date. Boards removes it after that day.
- **Keep a board beside a thread.** Turn on **Thread boards** and every
  thread gets its own **Board** button, for notes that belong to that
  conversation.
- **Edit it as Markdown.** **Open in Files** shows the same board as a
  Markdown file. The lists are its headings, and the cards are its bullets.

## How to use it

1. Install Boards from the Market in Loam (**Settings › Market**).
2. Open **Board** and write your first note under **Add a note**.
3. To change what is on, open **Settings › Plugins › Boards**. **Chat board**
   starts on and **Thread boards** starts off. Turning either one off hides
   its buttons and leaves your board files as they are.

## What it touches

Boards stays on your server and talks to no outside service.

- It keeps its files in a `Boards` folder in your vault: `Chat board.md`, and
  one `<Thread> — board.md` for each thread board.
- A small program on your server runs once an hour and removes cards whose
  expiry date has passed.
- It adds a short note to your agents' instructions that says where the board
  is and how a card is written. What they put there is up to you and them.

## Details

- Needs Loam 0.2.35 or later.
- A card is one Markdown bullet. Who wrote it, whether it is new and when it
  expires sit in a comment at the end of the line:
  `- [ ] Order the seeds <!-- Sprout · new · until 2026-12-24 -->`
- If the file changed somewhere else while you were editing, your edit stays
  in the tab so nothing is lost.
- The board of the thread with the id `general`, if you have one, also drops
  dated lines older than 14 days, once a day.
- Version history is in [CHANGELOG.md](CHANGELOG.md).

## License

GNU Affero General Public License, version 3. The card editor and the file
view are adapted from Loam. See [LICENSE](LICENSE).

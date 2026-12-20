# This is a fork of Open WebUI

Branch `atlas/v0.14.3`, based on the upstream tag `v0.14.3`.
Upstream: https://github.com/open-webui/open-webui

## Why we forked

We run a local model as an agent that works for minutes at a time with many tool calls,
and we mostly watch it from a phone. In stock 0.14.3:

- Status events can only be appended. A status line that ticks every second adds a new
  history entry every second, so a live timer and context figure are not practical.
- The status line is at the top of the reply and scrolls out of view as the reply grows.
- A status update does not trigger auto-scroll.
- The to-do card above the input can cover the newest activity on a small screen.

These need changes to the backend and the Svelte frontend, so a filter or custom CSS
cannot fix them.

## Changes

Each change is its own commit. `git log v0.14.3..atlas/v0.14.3` is the full list.

| Area | Change | Files |
|---|---|---|
| Status | A status event with an `id` replaces the earlier entry with the same `id`. Events without an `id` behave as upstream. | `backend/open_webui/models/chats.py`, `src/lib/components/chat/Chat.svelte` |
| Status | While a reply is running, its status line stays at the bottom of the screen. When done it returns to the top. | `src/lib/components/chat/Messages/ResponseMessage.svelte` |
| Scrolling | Follow the bottom on status updates and when the message area changes size. Only an upward swipe or wheel stops following, not a layout change. | `src/lib/components/chat/Chat.svelte` |
| To-dos | On narrow screens the card starts folded and shows the current item. | `src/lib/components/chat/Messages/ResponseMessage/TodoList.svelte` |
| Finished replies | Upstream's "collapse intermediate steps" is on by default. The closing status (`summary: true`) is the fold's title. The view lands on the start of the answer. | `StructuredOutputRenderer.svelte`, `ResponseMessage.svelte`, `ContentRenderer.svelte`, `Collapsible.svelte`, `InterfaceSettings.svelte`, `Chat.svelte` |
| Running replies | Only the last four rows show, with "N earlier" above. | `StructuredOutputRenderer.svelte` |
| Status | The status line shows under the model name and at the foot of the reply, while running and after. | `ResponseMessage.svelte`, `Collapsible.svelte` |
| Look | A status `highlight` is drawn in the accent colour with a pulsing dot. Reduced motion is respected. | `StatusItem.svelte`, `app.css` |
| Chat box | Follow-up suggestions off by default. On phones the composer is plus, model, microphone, send (terminal picker inside plus). Under replies: copy, read aloud, date, and a `...` button that opens the other actions in a bottom sheet. Orange send button. Tool rows blue, narration grey. | `Chat.svelte`, `MessageInput.svelte`, `ResponseMessage.svelte`, `AtlasSheet.svelte`, `StructuredOutputRenderer.svelte`, `app.css` |
| Reply text | Stray tool-call tags are hidden and Done / Verified / Open start their own lines (display only). | `src/lib/utils/atlasText.js`, `StructuredOutputRenderer.svelte` |
| Testing | `ATLAS_DISABLE_SCHEDULER=true` stops automations, timers and calendar alerts, so a copy of live data can run beside the live site. | `backend/open_webui/utils/automations.py` |

Branding (name and logo) is unchanged. The upstream `LICENSE` applies.

The live timer and context figure come from a filter function installed inside Open WebUI.
It is not part of this repository. It needs the `id` replacement above.

## Updating to a new upstream release

1. `git fetch upstream tag vX.Y.Z --no-tags`
2. `git checkout -b atlas/vX.Y.Z vX.Y.Z`
3. `git cherry-pick v0.14.3..atlas/v0.14.3` and resolve any conflicts.
4. Change the version numbers in this file.
5. Build, run beside the live site on a copy of the data, try it on a phone, then switch.

## Build

    docker build --build-arg BUILD_HASH=$(git rev-parse HEAD) -t open-webui-atlas:0.14.3 .

## Undo

Run the official image for the same version again (`ghcr.io/open-webui/open-webui:v0.14.3`).
The fork adds no database changes. If the live-status filter was updated for the fork,
restore the previous filter at the same time, or each tick will be appended again.

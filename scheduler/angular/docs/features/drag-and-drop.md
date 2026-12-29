# Angular Scheduler Drag and Drop

> Move and resize events with the pointer — snapped to a configurable step, previewed live, cancellable with Escape.

Drag an event to move it; drag its top or bottom edge to resize. Both
operations snap to the `snap` step (default `15` minutes), render a live
preview, and can be abandoned with <kbd>Escape</kbd> before release.
An edge the view cuts off (the event continues past the visible day, hours
or timeline window) has no handle; resize it where that edge is visible, or
change its time in the edit dialog.

```ts
import { Component } from '@angular/core'
import { SchedulerComponent } from '@coreui/angular-scheduler'
import type { EventChangePayload } from '@coreui/angular-scheduler'

const pad = (n: number) => String(n).padStart(2, '0')
const day = (offset: number) => {
  const date = new Date()
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7) + offset)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

@Component({
  selector: 'docs-scheduler-dnd-example',
  imports: [SchedulerComponent],
  template: `
    <c-scheduler
      [dayStartHour]="8"
      [dayEndHour]="18"
      [snap]="30"
      [events]="events"
      (eventChange)="onEventChange($event)"
    />
    <p class="mt-2 mb-0 text-body-secondary">{{ log }}</p>
  `
})
export class SchedulerDndExample {
  readonly events = [
    {
 id: 'kickoff', title: 'Kickoff', start: `${day(0)}T09:00`, end: `${day(0)}T10:00`
},
    {
 id: 'review', title: 'Review', start: `${day(2)}T13:00`, end: `${day(2)}T14:30`, color: '#2eb85c'
}
  ]
log = ''

  onEventChange(change: EventChangePayload): void {
    this.log = `${change.action}: ${change.event.title} → ${change.event.start}`
  }
}
```

## Scrolling at the edges

While you move or resize an event or select a range, holding the pointer
within 50 px of an edge scrolls that way, faster the closer the pointer is to
the edge, up to 300 px per second. An edge scrolls only once the pointer has
moved towards it, so a drag that starts inside the zone waits until you head
for the edge. The edge can belong to the scheduler's scroll area, a scrolling
container around it or the page: the one nearest the pointer scrolls, and one
that can go no further leaves it to the next. The preview stays under the
pointer while the content moves, also when you scroll with the wheel, and the
drop lands where the preview shows. Releasing, <kbd>Escape</kbd> or leaving
the zone stops the scrolling. Pressing an event or a slot with the pointer
cancels a keyboard grab in progress.

## Touch

On touch devices the grids pan natively — a drag starts from a **long
press** (~300 ms): hold an event until it engages, then move; page
scrolling is suppressed for the rest of the gesture and <kbd>Escape</kbd>
still cancels. A quick tap keeps its click semantics (selection + edit
dialog), and moving your finger right away simply scrolls.

## The eventChange payload

Every committed operation emits `eventChange`:

| Property | Description |
| --- | --- |
| `action` | `'create'`, `'move'`, `'resize'`, `'update'` or `'delete'`. |
| `event` | The event with its updated ISO dates. |
| `occurrence` | The affected occurrence (`key`, `start`, `end`), or `null` for `create`. |
| `revert` | Call to restore the previous state — e.g. when your API rejects the change. |
| `scope` | For recurring events: `'occurrence'`, `'future'` or `'all'`. |

Moving or resizing a single occurrence of a recurring event detaches it by
default: the series gains an exception date and the change materializes as a
standalone event. See [Recurrence](https://coreui.io/scheduler/angular/docs/features/recurrence/) for the other
scopes.

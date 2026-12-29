# Scroll Area Right to left

> Position the vertical scrollbar for right-to-left content.

## Set the direction

The computed direction of the viewport determines the position of the vertical track.
Set `dir="rtl"` on the root or a parent. The vertical overlay moves to the left.

```html
<div id="Direction" class="scroll-area border rounded" dir="rtl" style="height: 9rem">
  <div class="scroll-area-viewport" role="group" aria-label="آخر النشاطات" tabindex="0">
    <div class="scroll-area-content">
      <ol class="mb-0 p-4" lang="ar" style="line-height: 2rem">
        <li>إنشاء مسودة</li>
        <li>تحميل الصور</li>
        <li>طلب المراجعة</li>
        <li>تحديث الملف</li>
        <li>اعتماد التغييرات</li>
        <li>نشر المقال</li>
      </ol>
    </div>
  </div>
</div>
```

```js
import { ScrollArea } from '@coreui/scroll-area'
import '@coreui/scroll-area/styles.css'

const root = document.querySelector('#Direction')
new ScrollArea(root, { orientation: 'vertical', visibility: 'auto' })
```

## Change direction at runtime

Change `dir` on the viewport, the root or a parent. Scroll Area reads the computed direction on the next animation frame. A change in the window size is unnecessary. The horizontal start edge is on the right in RTL.

Try switching **RTL** in the [playground](https://coreui.io/scroll-area/docs/getting-started/playground/).

# React Scroll Area Right to left

> Position the vertical scrollbar for right-to-left content.

## Set the direction

The computed direction of the viewport determines the position of the vertical track.
Set `dir="rtl"` on the root or a parent. The vertical overlay moves to the left.

```html
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export function ScrollAreaDirectionExample() {
  return (
    <CScrollArea
      ariaLabel="آخر النشاطات"
      className="border rounded"
      dir="rtl"
      visibility="auto"
      orientation="vertical"
      style={{ height: '9rem' }}
    >
      <ol className="mb-0 p-4" lang="ar" style={{ lineHeight: '2rem' }}>
        <li>إنشاء مسودة</li>
        <li>تحميل الصور</li>
        <li>طلب المراجعة</li>
        <li>تحديث الملف</li>
        <li>اعتماد التغييرات</li>
        <li>نشر المقال</li>
      </ol>
    </CScrollArea>
  )
}
```

## Change direction at runtime

Change `dir` on the viewport, the root or a parent. Scroll Area reads the computed direction on the next animation frame. A change in the window size is unnecessary. The horizontal start edge is on the right in RTL.

Try switching **RTL** in the [playground](https://coreui.io/scroll-area/react/docs/getting-started/playground/).

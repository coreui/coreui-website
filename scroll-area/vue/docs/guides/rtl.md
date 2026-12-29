# Vue Scroll Area Right to left

> Position the vertical scrollbar for right-to-left content.

## Set the direction

The computed direction of the viewport determines the position of the vertical track.
Set `dir="rtl"` on the root or a parent. The vertical overlay moves to the left.

```html
<script setup lang="ts">
import { CScrollArea } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
</script>
<template>
  <CScrollArea
    aria-label="آخر النشاطات"
    class="border rounded"
    dir="rtl"
    style="height: 9rem"
    visibility="auto"
    orientation="vertical"
    ><ol class="mb-0 p-4" lang="ar" style="line-height: 2rem">
      <li>إنشاء مسودة</li>
      <li>تحميل الصور</li>
      <li>طلب المراجعة</li>
      <li>تحديث الملف</li>
      <li>اعتماد التغييرات</li>
      <li>نشر المقال</li>
    </ol></CScrollArea
  >
</template>
```

## Change direction at runtime

Change `dir` on the viewport, the root or a parent. Scroll Area reads the computed direction on the next animation frame. A change in the window size is unnecessary. The horizontal start edge is on the right in RTL.

Try switching **RTL** in the [playground](https://coreui.io/scroll-area/vue/docs/getting-started/playground/).

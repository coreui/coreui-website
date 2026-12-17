import"./chunk-oNsce7t3.js";import"./chunk-Cm0HF-5L.js";import{t as $}from"./chunk-7uzerMpk.js";import{t as c}from"./chunk-DKIZhRzl.js";import{Ai as Mm,Eo as xC,F as I1,Ia as hu,Mi as Nm,Pi as Nt,Ri as Pb,Tt as Vy,Ya as lw,bt as U2,ir as t1,qa as ls,vr as xo,z as Io}from"./main-BFGLZCUJ.js";var h=class o{constructor(){this.#e=/* @__PURE__ */ new Date;this.startDate=Nt(new Date(this.#e.getFullYear(),this.#e.getMonth(),3));this.endDate=Nt(new Date(this.startDate().getFullYear(),this.startDate().getMonth(),this.startDate().getDate()+7))}#e;static{this.ɵfac=function(a){return new(a||o)}}static{this.ɵcmp=Pb({type:o,selectors:[[`app-calendar`]],decls:190,vars:3,consts:[[`xs`,`12`],[`href`,`components/calendar`,`title`,`Calendar`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/calendar/#days`],[1,`d-flex`,`justify-content-center`],[`locale`,`en-US`,1,`bg-body`,`border`,`rounded`,3,`startDate`],[`href`,`components/calendar/#weeks`],[`selectionType`,`week`,`showWeekNumber`,``,`startDate`,`2025W42`,`calendarDate`,`2025W42`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar/#months`],[`selectionType`,`month`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar/#years`],[`selectionType`,`year`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar#multiple-calendar-panels`],[`calendars`,`2`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar/#range-selection`],[`calendars`,`2`,`range`,``,1,`bg-body`,`border`,`rounded`,3,`startDate`,`endDate`]],template:function(a,l){a&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Calendar`),hu(),xC(12,` `),ls(13,`small`),xC(14,`Days`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`,3),xC(20,`
          Select specific days using the Angular Calendar component. The example below shows basic
          usage.
        `),hu(),xC(21,`
        `),ls(22,`app-docs-example`,4),xC(23,`
          `),ls(24,`div`,5),xC(25,`
            `),Nm(26,`c-calendar`,6),xC(27,`
          `),hu(),xC(28,`
        `),hu(),xC(29,`
      `),hu(),xC(30,`
    `),hu(),xC(31,`
    `),ls(32,`c-card`,2),xC(33,`
      `),ls(34,`c-card-header`),xC(35,`
        `),ls(36,`strong`),xC(37,`Angular Calendar`),hu(),xC(38,` `),ls(39,`small`),xC(40,`Weeks`),hu(),xC(41,`
      `),hu(),xC(42,`
      `),ls(43,`c-card-body`),xC(44,`
        `),ls(45,`p`,3),xC(46,`
          Set the `),ls(47,`code`),xC(48,`selectionType`),hu(),xC(49,` to `),ls(50,`code`),xC(51,`week`),hu(),xC(52,` to enable selection of entire
          week. You can also add `),ls(53,`code`),xC(54,`showWeekNumber`),hu(),xC(55,` to show week numbers.
        `),hu(),xC(56,`
        `),ls(57,`app-docs-example`,7),xC(58,`
          `),ls(59,`div`,5),xC(60,`
            `),Nm(61,`c-calendar`,8),xC(62,`
          `),hu(),xC(63,`
        `),hu(),xC(64,`
      `),hu(),xC(65,`
    `),hu(),xC(66,`
    `),ls(67,`c-card`,2),xC(68,`
      `),ls(69,`c-card-header`),xC(70,`
        `),ls(71,`strong`),xC(72,`Angular Calendar`),hu(),xC(73,` `),ls(74,`small`),xC(75,`Months`),hu(),xC(76,`
      `),hu(),xC(77,`
      `),ls(78,`c-card-body`),xC(79,`
        `),ls(80,`p`,3),xC(81,`
          Set the `),ls(82,`code`),xC(83,`selectionType`),hu(),xC(84,` property to `),ls(85,`code`),xC(86,`month`),hu(),xC(87,` to enable selection
          of entire months.
        `),hu(),xC(88,`
        `),ls(89,`app-docs-example`,9),xC(90,`
          `),ls(91,`div`,5),xC(92,`
            `),Nm(93,`c-calendar`,10),xC(94,`
          `),hu(),xC(95,`
        `),hu(),xC(96,`
      `),hu(),xC(97,`
    `),hu(),xC(98,`
    `),ls(99,`c-card`,2),xC(100,`
      `),ls(101,`c-card-header`),xC(102,`
        `),ls(103,`strong`),xC(104,`Angular Calendar`),hu(),xC(105,` `),ls(106,`small`),xC(107,`Years`),hu(),xC(108,`
      `),hu(),xC(109,`
      `),ls(110,`c-card-body`),xC(111,`
        `),ls(112,`p`,3),xC(113,`
          Set the `),ls(114,`code`),xC(115,`selectionType`),hu(),xC(116,` property to `),ls(117,`code`),xC(118,`year`),hu(),xC(119,` to enable selection
          of years.
        `),hu(),xC(120,`
        `),ls(121,`app-docs-example`,11),xC(122,`
          `),ls(123,`div`,5),xC(124,`
            `),Nm(125,`c-calendar`,12),xC(126,`
          `),hu(),xC(127,`
        `),hu(),xC(128,`
      `),hu(),xC(129,`
    `),hu(),xC(130,`
    `),ls(131,`c-card`,2),xC(132,`
      `),ls(133,`c-card-header`),xC(134,`
        `),ls(135,`strong`),xC(136,`Angular Calendar`),hu(),xC(137,` `),ls(138,`small`),xC(139,` Multiple calendar panels`),hu(),xC(140,`
      `),hu(),xC(141,`
      `),ls(142,`c-card-body`),xC(143,`
        `),ls(144,`p`,3),xC(145,`
          Display multiple calendar panels side by side by setting the `),ls(146,`code`),xC(147,`calendars`),hu(),xC(148,` property. This can be useful for selecting ranges or comparing dates across different months.
        `),hu(),xC(149,`
        `),ls(150,`app-docs-example`,13),xC(151,`
          `),ls(152,`div`,5),xC(153,`
            `),Nm(154,`c-calendar`,14),xC(155,`
          `),hu(),xC(156,`
        `),hu(),xC(157,`
      `),hu(),xC(158,`
    `),hu(),xC(159,`
    `),ls(160,`c-card`,2),xC(161,`
      `),ls(162,`c-card-header`),xC(163,`
        `),ls(164,`strong`),xC(165,`Angular Calendar`),hu(),xC(166,` `),ls(167,`small`),xC(168,` Range selection`),hu(),xC(169,`
      `),hu(),xC(170,`
      `),ls(171,`c-card-body`),xC(172,`
        `),ls(173,`p`,3),xC(174,`
          Enable `),ls(175,`code`),xC(176,`range`),hu(),xC(177,` selection to allow users to pick a start and end date. This example shows how to configure the Angular Calendar component to handle date ranges.
        `),hu(),xC(178,`
        `),ls(179,`app-docs-example`,15),xC(180,`
          `),ls(181,`div`,5),xC(182,`
            `),Nm(183,`c-calendar`,16),xC(184,`
          `),hu(),xC(185,`
        `),hu(),xC(186,`
      `),hu(),xC(187,`
    `),hu(),xC(188,`
  `),hu(),xC(189,`
`),hu()),a&2&&(lw(26),Mm(`startDate`,l.startDate()),lw(157),Mm(`startDate`,l.startDate())(`endDate`,l.endDate()))},dependencies:[I1,Vy,xo,Io,t1,c,$,U2],encapsulation:2})}};export{h as CalendarsComponent};
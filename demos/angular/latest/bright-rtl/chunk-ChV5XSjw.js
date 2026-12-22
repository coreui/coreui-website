import"./chunk-enwDT3a0.js";import"./chunk-DYqCv0iw.js";import{t as $}from"./chunk-MB3FCffN.js";import{t as c}from"./chunk-CQCtKqYF.js";import{F as Hy,Fa as hu,Mt as X2,Sn as i1,Va as kC,Wi as St,io as pw,ko as xm,ni as Am,vr as xo,vt as T1,xa as cs,yi as Hb,z as Io}from"./main-6ODFTDW3.js";var h=class o{constructor(){this.#e=/* @__PURE__ */ new Date;this.startDate=St(new Date(this.#e.getFullYear(),this.#e.getMonth(),3));this.endDate=St(new Date(this.startDate().getFullYear(),this.startDate().getMonth(),this.startDate().getDate()+7))}#e;static{this.ɵfac=function(a){return new(a||o)}}static{this.ɵcmp=Hb({type:o,selectors:[[`app-calendar`]],decls:190,vars:3,consts:[[`xs`,`12`],[`href`,`components/calendar`,`title`,`Calendar`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`components/calendar/#days`],[1,`d-flex`,`justify-content-center`],[`locale`,`en-US`,1,`bg-body`,`border`,`rounded`,3,`startDate`],[`href`,`components/calendar/#weeks`],[`selectionType`,`week`,`showWeekNumber`,``,`startDate`,`2025W42`,`calendarDate`,`2025W42`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar/#months`],[`selectionType`,`month`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar/#years`],[`selectionType`,`year`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar#multiple-calendar-panels`],[`calendars`,`2`,1,`bg-body`,`border`,`rounded`],[`href`,`components/calendar/#range-selection`],[`calendars`,`2`,`range`,``,1,`bg-body`,`border`,`rounded`,3,`startDate`,`endDate`]],template:function(a,l){a&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Calendar`),hu(),kC(12,` `),cs(13,`small`),kC(14,`Days`),hu(),kC(15,`
      `),hu(),kC(16,`
      `),cs(17,`c-card-body`),kC(18,`
        `),cs(19,`p`,3),kC(20,`
          Select specific days using the Angular Calendar component. The example below shows basic
          usage.
        `),hu(),kC(21,`
        `),cs(22,`app-docs-example`,4),kC(23,`
          `),cs(24,`div`,5),kC(25,`
            `),Am(26,`c-calendar`,6),kC(27,`
          `),hu(),kC(28,`
        `),hu(),kC(29,`
      `),hu(),kC(30,`
    `),hu(),kC(31,`
    `),cs(32,`c-card`,2),kC(33,`
      `),cs(34,`c-card-header`),kC(35,`
        `),cs(36,`strong`),kC(37,`Angular Calendar`),hu(),kC(38,` `),cs(39,`small`),kC(40,`Weeks`),hu(),kC(41,`
      `),hu(),kC(42,`
      `),cs(43,`c-card-body`),kC(44,`
        `),cs(45,`p`,3),kC(46,`
          Set the `),cs(47,`code`),kC(48,`selectionType`),hu(),kC(49,` to `),cs(50,`code`),kC(51,`week`),hu(),kC(52,` to enable selection of entire
          week. You can also add `),cs(53,`code`),kC(54,`showWeekNumber`),hu(),kC(55,` to show week numbers.
        `),hu(),kC(56,`
        `),cs(57,`app-docs-example`,7),kC(58,`
          `),cs(59,`div`,5),kC(60,`
            `),Am(61,`c-calendar`,8),kC(62,`
          `),hu(),kC(63,`
        `),hu(),kC(64,`
      `),hu(),kC(65,`
    `),hu(),kC(66,`
    `),cs(67,`c-card`,2),kC(68,`
      `),cs(69,`c-card-header`),kC(70,`
        `),cs(71,`strong`),kC(72,`Angular Calendar`),hu(),kC(73,` `),cs(74,`small`),kC(75,`Months`),hu(),kC(76,`
      `),hu(),kC(77,`
      `),cs(78,`c-card-body`),kC(79,`
        `),cs(80,`p`,3),kC(81,`
          Set the `),cs(82,`code`),kC(83,`selectionType`),hu(),kC(84,` property to `),cs(85,`code`),kC(86,`month`),hu(),kC(87,` to enable selection
          of entire months.
        `),hu(),kC(88,`
        `),cs(89,`app-docs-example`,9),kC(90,`
          `),cs(91,`div`,5),kC(92,`
            `),Am(93,`c-calendar`,10),kC(94,`
          `),hu(),kC(95,`
        `),hu(),kC(96,`
      `),hu(),kC(97,`
    `),hu(),kC(98,`
    `),cs(99,`c-card`,2),kC(100,`
      `),cs(101,`c-card-header`),kC(102,`
        `),cs(103,`strong`),kC(104,`Angular Calendar`),hu(),kC(105,` `),cs(106,`small`),kC(107,`Years`),hu(),kC(108,`
      `),hu(),kC(109,`
      `),cs(110,`c-card-body`),kC(111,`
        `),cs(112,`p`,3),kC(113,`
          Set the `),cs(114,`code`),kC(115,`selectionType`),hu(),kC(116,` property to `),cs(117,`code`),kC(118,`year`),hu(),kC(119,` to enable selection
          of years.
        `),hu(),kC(120,`
        `),cs(121,`app-docs-example`,11),kC(122,`
          `),cs(123,`div`,5),kC(124,`
            `),Am(125,`c-calendar`,12),kC(126,`
          `),hu(),kC(127,`
        `),hu(),kC(128,`
      `),hu(),kC(129,`
    `),hu(),kC(130,`
    `),cs(131,`c-card`,2),kC(132,`
      `),cs(133,`c-card-header`),kC(134,`
        `),cs(135,`strong`),kC(136,`Angular Calendar`),hu(),kC(137,` `),cs(138,`small`),kC(139,` Multiple calendar panels`),hu(),kC(140,`
      `),hu(),kC(141,`
      `),cs(142,`c-card-body`),kC(143,`
        `),cs(144,`p`,3),kC(145,`
          Display multiple calendar panels side by side by setting the `),cs(146,`code`),kC(147,`calendars`),hu(),kC(148,` property. This can be useful for selecting ranges or comparing dates across different months.
        `),hu(),kC(149,`
        `),cs(150,`app-docs-example`,13),kC(151,`
          `),cs(152,`div`,5),kC(153,`
            `),Am(154,`c-calendar`,14),kC(155,`
          `),hu(),kC(156,`
        `),hu(),kC(157,`
      `),hu(),kC(158,`
    `),hu(),kC(159,`
    `),cs(160,`c-card`,2),kC(161,`
      `),cs(162,`c-card-header`),kC(163,`
        `),cs(164,`strong`),kC(165,`Angular Calendar`),hu(),kC(166,` `),cs(167,`small`),kC(168,` Range selection`),hu(),kC(169,`
      `),hu(),kC(170,`
      `),cs(171,`c-card-body`),kC(172,`
        `),cs(173,`p`,3),kC(174,`
          Enable `),cs(175,`code`),kC(176,`range`),hu(),kC(177,` selection to allow users to pick a start and end date. This example shows how to configure the Angular Calendar component to handle date ranges.
        `),hu(),kC(178,`
        `),cs(179,`app-docs-example`,15),kC(180,`
          `),cs(181,`div`,5),kC(182,`
            `),Am(183,`c-calendar`,16),kC(184,`
          `),hu(),kC(185,`
        `),hu(),kC(186,`
      `),hu(),kC(187,`
    `),hu(),kC(188,`
  `),hu(),kC(189,`
`),hu()),a&2&&(pw(26),xm(`startDate`,l.startDate()),pw(157),xm(`startDate`,l.startDate())(`endDate`,l.endDate()))},dependencies:[T1,Hy,xo,Io,i1,c,$,X2],encapsulation:2})}};export{h as CalendarsComponent};
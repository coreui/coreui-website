import"./chunk-DiZPfX6z.js";import"./chunk-_5JpAR2m.js";import{t as $}from"./chunk-DAS58Psk.js";import{t as c}from"./chunk-BEcFKpQl.js";import{L as Io,La as kC,Oo as zC,P as I1,Qn as t1,Qr as Am,To as xm,Un as q2,V as K2,_a as cs,eo as pw,hi as Hb,hr as xo,ja as hu,ut as R2,wn as jy}from"./main-IANTZBPQ.js";var C=()=>[`JavaScript`,`TypeScript`,`Accessibility`];var A=()=>[`Feature`,`Approved`,`Needs review`,`Blocking`];var I=()=>[`HTML`];var F=()=>[`JavaScript`];var w=()=>[`TypeScript`];var k=()=>[`Angular`,`Vite`];var D=()=>[`Read only`,`Locked`];var T=()=>[`JavaScript`,`TypeScript`];var L=()=>[`olivia@coreui.io`,`ethan@coreui.io`];var N=()=>[`Product`,`Design`,`Docs`];var g=class m{constructor(){this.#e={Approved:`chip-success`,Blocking:`chip-danger`,Feature:`chip-primary`,"Needs review":`chip-warning`};this.issueClassName=p=>this.#e[p]??``}#e;static{this.ɵfac=function(c){return new(c||m)}}static{this.ɵcmp=Hb({type:m,selectors:[[`app-chip-input`]],decls:224,vars:22,consts:[[`xs`,`12`],[`href`,`forms/chip-input`,`title`,`Chip Input`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/chip-input#basic-example`],[`label`,`Skills:`,`placeholder`,`Add a skill...`,3,`value`],[`href`,`forms/chip-input#variants`],[`aria-label`,`Issue labels`,`placeholder`,`Add label...`,3,`chipClassName`,`value`],[`href`,`forms/chip-input#sizes`],[1,`mb-3`],[`label`,`Small`,`size`,`sm`,`placeholder`,`Add small tag...`,3,`value`],[`label`,`Default`,`placeholder`,`Add default tag...`,3,`value`],[`label`,`Large`,`size`,`lg`,`placeholder`,`Add large tag...`,3,`value`],[`href`,`forms/chip-input#empty-state`],[`aria-label`,`Tags`,`placeholder`,`Start typing tags...`],[`cLabel`,``,`for`,`techStackInput`],[`id`,`techStackInput`,`aria-describedby`,`techStackHint`,`placeholder`,`Add package...`,3,`value`],[`id`,`techStackHint`,`cFormText`,``],[`href`,`forms/chip-input#disabled`],[`aria-label`,`Locked tags`,`disabled`,``,`placeholder`,`Input disabled`,3,`removable`,`value`],[`aria-label`,`Languages`,`readonly`,``,`placeholder`,`Read-only values`,3,`value`],[`href`,`forms/chip-input#with-label`],[1,`row`,`g-3`],[1,`col-12`],[`cLabel`,``,`for`,`recipientsInput`],[`id`,`recipientsInput`,`aria-describedby`,`recipientsHint`,`placeholder`,`Add email...`,3,`value`],[`id`,`recipientsHint`,`cFormText`,``],[`cLabel`,``,`for`,`categoriesInput`],[`id`,`categoriesInput`,`chipClassName`,`chip-outline`,`placeholder`,`Add category...`,3,`value`]],template:function(c,f){c&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Chip Input`),hu(),kC(12,` `),cs(13,`small`),kC(14,`Basic example`),hu(),kC(15,`
      `),hu(),kC(16,`
      `),cs(17,`c-card-body`),kC(18,`
        `),cs(19,`p`,3),kC(20,`
          Chip input lets users enter multiple values in one field. Use the
          `),cs(21,`code`),kC(22,`c-chip-input`),hu(),kC(23,` component with inputs like `),cs(24,`code`),kC(25,`placeholder`),hu(),kC(26,` and
          `),cs(27,`code`),kC(28,`value`),hu(),kC(29,`.
        `),hu(),kC(30,`
        `),cs(31,`app-docs-example`,4),kC(32,`
          `),Am(33,`c-chip-input`,5),kC(34,`
        `),hu(),kC(35,`
      `),hu(),kC(36,`
    `),hu(),kC(37,`

    `),cs(38,`c-card`,2),kC(39,`
      `),cs(40,`c-card-header`),kC(41,`
        `),cs(42,`strong`),kC(43,`Angular Chip Input`),hu(),kC(44,` `),cs(45,`small`),kC(46,`Variants`),hu(),kC(47,`
      `),hu(),kC(48,`
      `),cs(49,`c-card-body`),kC(50,`
        `),cs(51,`p`,3),kC(52,`
          Use the `),cs(53,`code`),kC(54,`chipClassName`),hu(),kC(55,` input to apply contextual chip styles, which is handy
          for labels, issue types, or priorities.
        `),hu(),kC(56,`
        `),cs(57,`app-docs-example`,6),kC(58,`
          `),Am(59,`c-chip-input`,7),kC(60,`
        `),hu(),kC(61,`
      `),hu(),kC(62,`
    `),hu(),kC(63,`

    `),cs(64,`c-card`,2),kC(65,`
      `),cs(66,`c-card-header`),kC(67,`
        `),cs(68,`strong`),kC(69,`Angular Chip Input`),hu(),kC(70,` `),cs(71,`small`),kC(72,`Sizes`),hu(),kC(73,`
      `),hu(),kC(74,`
      `),cs(75,`c-card-body`),kC(76,`
        `),cs(77,`p`,3),kC(78,`
          Use the `),cs(79,`code`),kC(80,`size`),hu(),kC(81,` input with `),cs(82,`code`),kC(83,`"sm"`),hu(),kC(84,` or `),cs(85,`code`),kC(86,`"lg"`),hu(),kC(87,` to align the
          field with surrounding form controls.
        `),hu(),kC(88,`
        `),cs(89,`app-docs-example`,8),kC(90,`
          `),cs(91,`div`,9),kC(92,`
            `),Am(93,`c-chip-input`,10),kC(94,`
          `),hu(),kC(95,`
          `),cs(96,`div`,9),kC(97,`
            `),Am(98,`c-chip-input`,11),kC(99,`
          `),hu(),kC(100,`
          `),Am(101,`c-chip-input`,12),kC(102,`
        `),hu(),kC(103,`
      `),hu(),kC(104,`
    `),hu(),kC(105,`
  `),hu(),kC(106,`

  `),cs(107,`c-col`,0),kC(108,`
    `),cs(109,`c-card`,2),kC(110,`
      `),cs(111,`c-card-header`),kC(112,`
        `),cs(113,`strong`),kC(114,`Angular Chip Input`),hu(),kC(115,` `),cs(116,`small`),kC(117,`Empty state and label`),hu(),kC(118,`
      `),hu(),kC(119,`
      `),cs(120,`c-card-body`),kC(121,`
        `),cs(122,`p`,3),kC(123,`
          You can start with an empty field or use a separate `),cs(124,`code`),kC(125,`cLabel`),hu(),kC(126,` for clearer form
          structure and accessibility.
        `),hu(),kC(127,`
        `),cs(128,`app-docs-example`,13),kC(129,`
          `),cs(130,`div`,9),kC(131,`
            `),Am(132,`c-chip-input`,14),kC(133,`
          `),hu(),kC(134,`
          `),cs(135,`label`,15),kC(136,`Tech stack`),hu(),kC(137,`
          `),Am(138,`c-chip-input`,16),kC(139,`
          `),cs(140,`div`,17),kC(141,`Press Enter or comma to add a value.`),hu(),kC(142,`
        `),hu(),kC(143,`
      `),hu(),kC(144,`
    `),hu(),kC(145,`

    `),cs(146,`c-card`,2),kC(147,`
      `),cs(148,`c-card-header`),kC(149,`
        `),cs(150,`strong`),kC(151,`Angular Chip Input`),hu(),kC(152,` `),cs(153,`small`),kC(154,`Disabled and readonly`),hu(),kC(155,`
      `),hu(),kC(156,`
      `),cs(157,`c-card-body`),kC(158,`
        `),cs(159,`p`,3),kC(160,`
          Use the `),cs(161,`code`),kC(162,`disabled`),hu(),kC(163,` input to block interaction entirely, or
          `),cs(164,`code`),kC(165,`readonly`),hu(),kC(166,` to keep values visible while preventing changes.
        `),hu(),kC(167,`
        `),cs(168,`app-docs-example`,18),kC(169,`
          `),cs(170,`div`,9),kC(171,`
            `),Am(172,`c-chip-input`,19),kC(173,`
          `),hu(),kC(174,`
          `),Am(175,`c-chip-input`,20),kC(176,`
        `),hu(),kC(177,`
      `),hu(),kC(178,`
    `),hu(),kC(179,`

    `),cs(180,`c-card`,2),kC(181,`
      `),cs(182,`c-card-header`),kC(183,`
        `),cs(184,`strong`),kC(185,`Angular Chip Input`),hu(),kC(186,` `),cs(187,`small`),kC(188,`Form-friendly examples`),hu(),kC(189,`
      `),hu(),kC(190,`
      `),cs(191,`c-card-body`),kC(192,`
        `),cs(193,`p`,3),kC(194,`
          The component integrates well with ordinary forms, including helper text and predefined
          values.
        `),hu(),kC(195,`
        `),cs(196,`app-docs-example`,21),kC(197,`
          `),cs(198,`form`,22),kC(199,`
            `),cs(200,`div`,23),kC(201,`
              `),cs(202,`label`,24),kC(203,`Recipients`),hu(),kC(204,`
              `),Am(205,`c-chip-input`,25),kC(206,`
              `),cs(207,`div`,26),kC(208,`Add one address at a time and press Enter.`),hu(),kC(209,`
            `),hu(),kC(210,`
            `),cs(211,`div`,23),kC(212,`
              `),cs(213,`label`,27),kC(214,`Categories`),hu(),kC(215,`
              `),Am(216,`c-chip-input`,28),kC(217,`
            `),hu(),kC(218,`
          `),hu(),kC(219,`
        `),hu(),kC(220,`
      `),hu(),kC(221,`
    `),hu(),kC(222,`
  `),hu(),kC(223,`
`),hu()),c&2&&(pw(33),xm(`value`,zC(12,C)),pw(26),xm(`chipClassName`,f.issueClassName)(`value`,zC(13,A)),pw(34),xm(`value`,zC(14,I)),pw(5),xm(`value`,zC(15,F)),pw(3),xm(`value`,zC(16,w)),pw(37),xm(`value`,zC(17,k)),pw(34),xm(`removable`,!1)(`value`,zC(18,D)),pw(3),xm(`value`,zC(19,T)),pw(30),xm(`value`,zC(20,L)),pw(11),xm(`value`,zC(21,N)))},dependencies:[K2,I1,Io,t1,xo,$,c,R2,jy,q2],encapsulation:2})}};export{g as AppChipInputComponent};
import"./chunk-tSvBUe9U.js";import"./chunk-Ce1ZhDuZ.js";import{t as $}from"./chunk-CzpH0kqc.js";import{t as c}from"./chunk-B7t_lKdF.js";import{Ai as Mm,Eo as xC,F as I1,Ia as hu,Mi as Nm,Ri as Pb,Ya as lw,Yi as UC,bt as U2,ir as t1,kn as jy,qa as ls,vr as xo,x as E2,xt as V2,z as Io}from"./main-I222MYF3.js";var C=()=>[`JavaScript`,`TypeScript`,`Accessibility`];var A=()=>[`Feature`,`Approved`,`Needs review`,`Blocking`];var I=()=>[`HTML`];var F=()=>[`JavaScript`];var w=()=>[`TypeScript`];var k=()=>[`Angular`,`Vite`];var D=()=>[`Read only`,`Locked`];var T=()=>[`JavaScript`,`TypeScript`];var L=()=>[`olivia@coreui.io`,`ethan@coreui.io`];var N=()=>[`Product`,`Design`,`Docs`];var g=class m{constructor(){this.#e={Approved:`chip-success`,Blocking:`chip-danger`,Feature:`chip-primary`,"Needs review":`chip-warning`};this.issueClassName=p=>this.#e[p]??``}#e;static{this.ɵfac=function(c){return new(c||m)}}static{this.ɵcmp=Pb({type:m,selectors:[[`app-chip-input`]],decls:224,vars:22,consts:[[`xs`,`12`],[`href`,`forms/chip-input`,`title`,`Chip Input`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/chip-input#basic-example`],[`label`,`Skills:`,`placeholder`,`Add a skill...`,3,`value`],[`href`,`forms/chip-input#variants`],[`aria-label`,`Issue labels`,`placeholder`,`Add label...`,3,`chipClassName`,`value`],[`href`,`forms/chip-input#sizes`],[1,`mb-3`],[`label`,`Small`,`size`,`sm`,`placeholder`,`Add small tag...`,3,`value`],[`label`,`Default`,`placeholder`,`Add default tag...`,3,`value`],[`label`,`Large`,`size`,`lg`,`placeholder`,`Add large tag...`,3,`value`],[`href`,`forms/chip-input#empty-state`],[`aria-label`,`Tags`,`placeholder`,`Start typing tags...`],[`cLabel`,``,`for`,`techStackInput`],[`id`,`techStackInput`,`aria-describedby`,`techStackHint`,`placeholder`,`Add package...`,3,`value`],[`id`,`techStackHint`,`cFormText`,``],[`href`,`forms/chip-input#disabled`],[`aria-label`,`Locked tags`,`disabled`,``,`placeholder`,`Input disabled`,3,`removable`,`value`],[`aria-label`,`Languages`,`readonly`,``,`placeholder`,`Read-only values`,3,`value`],[`href`,`forms/chip-input#with-label`],[1,`row`,`g-3`],[1,`col-12`],[`cLabel`,``,`for`,`recipientsInput`],[`id`,`recipientsInput`,`aria-describedby`,`recipientsHint`,`placeholder`,`Add email...`,3,`value`],[`id`,`recipientsHint`,`cFormText`,``],[`cLabel`,``,`for`,`categoriesInput`],[`id`,`categoriesInput`,`chipClassName`,`chip-outline`,`placeholder`,`Add category...`,3,`value`]],template:function(c,f){c&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Chip Input`),hu(),xC(12,` `),ls(13,`small`),xC(14,`Basic example`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`,3),xC(20,`
          Chip input lets users enter multiple values in one field. Use the
          `),ls(21,`code`),xC(22,`c-chip-input`),hu(),xC(23,` component with inputs like `),ls(24,`code`),xC(25,`placeholder`),hu(),xC(26,` and
          `),ls(27,`code`),xC(28,`value`),hu(),xC(29,`.
        `),hu(),xC(30,`
        `),ls(31,`app-docs-example`,4),xC(32,`
          `),Nm(33,`c-chip-input`,5),xC(34,`
        `),hu(),xC(35,`
      `),hu(),xC(36,`
    `),hu(),xC(37,`

    `),ls(38,`c-card`,2),xC(39,`
      `),ls(40,`c-card-header`),xC(41,`
        `),ls(42,`strong`),xC(43,`Angular Chip Input`),hu(),xC(44,` `),ls(45,`small`),xC(46,`Variants`),hu(),xC(47,`
      `),hu(),xC(48,`
      `),ls(49,`c-card-body`),xC(50,`
        `),ls(51,`p`,3),xC(52,`
          Use the `),ls(53,`code`),xC(54,`chipClassName`),hu(),xC(55,` input to apply contextual chip styles, which is handy
          for labels, issue types, or priorities.
        `),hu(),xC(56,`
        `),ls(57,`app-docs-example`,6),xC(58,`
          `),Nm(59,`c-chip-input`,7),xC(60,`
        `),hu(),xC(61,`
      `),hu(),xC(62,`
    `),hu(),xC(63,`

    `),ls(64,`c-card`,2),xC(65,`
      `),ls(66,`c-card-header`),xC(67,`
        `),ls(68,`strong`),xC(69,`Angular Chip Input`),hu(),xC(70,` `),ls(71,`small`),xC(72,`Sizes`),hu(),xC(73,`
      `),hu(),xC(74,`
      `),ls(75,`c-card-body`),xC(76,`
        `),ls(77,`p`,3),xC(78,`
          Use the `),ls(79,`code`),xC(80,`size`),hu(),xC(81,` input with `),ls(82,`code`),xC(83,`"sm"`),hu(),xC(84,` or `),ls(85,`code`),xC(86,`"lg"`),hu(),xC(87,` to align the
          field with surrounding form controls.
        `),hu(),xC(88,`
        `),ls(89,`app-docs-example`,8),xC(90,`
          `),ls(91,`div`,9),xC(92,`
            `),Nm(93,`c-chip-input`,10),xC(94,`
          `),hu(),xC(95,`
          `),ls(96,`div`,9),xC(97,`
            `),Nm(98,`c-chip-input`,11),xC(99,`
          `),hu(),xC(100,`
          `),Nm(101,`c-chip-input`,12),xC(102,`
        `),hu(),xC(103,`
      `),hu(),xC(104,`
    `),hu(),xC(105,`
  `),hu(),xC(106,`

  `),ls(107,`c-col`,0),xC(108,`
    `),ls(109,`c-card`,2),xC(110,`
      `),ls(111,`c-card-header`),xC(112,`
        `),ls(113,`strong`),xC(114,`Angular Chip Input`),hu(),xC(115,` `),ls(116,`small`),xC(117,`Empty state and label`),hu(),xC(118,`
      `),hu(),xC(119,`
      `),ls(120,`c-card-body`),xC(121,`
        `),ls(122,`p`,3),xC(123,`
          You can start with an empty field or use a separate `),ls(124,`code`),xC(125,`cLabel`),hu(),xC(126,` for clearer form
          structure and accessibility.
        `),hu(),xC(127,`
        `),ls(128,`app-docs-example`,13),xC(129,`
          `),ls(130,`div`,9),xC(131,`
            `),Nm(132,`c-chip-input`,14),xC(133,`
          `),hu(),xC(134,`
          `),ls(135,`label`,15),xC(136,`Tech stack`),hu(),xC(137,`
          `),Nm(138,`c-chip-input`,16),xC(139,`
          `),ls(140,`div`,17),xC(141,`Press Enter or comma to add a value.`),hu(),xC(142,`
        `),hu(),xC(143,`
      `),hu(),xC(144,`
    `),hu(),xC(145,`

    `),ls(146,`c-card`,2),xC(147,`
      `),ls(148,`c-card-header`),xC(149,`
        `),ls(150,`strong`),xC(151,`Angular Chip Input`),hu(),xC(152,` `),ls(153,`small`),xC(154,`Disabled and readonly`),hu(),xC(155,`
      `),hu(),xC(156,`
      `),ls(157,`c-card-body`),xC(158,`
        `),ls(159,`p`,3),xC(160,`
          Use the `),ls(161,`code`),xC(162,`disabled`),hu(),xC(163,` input to block interaction entirely, or
          `),ls(164,`code`),xC(165,`readonly`),hu(),xC(166,` to keep values visible while preventing changes.
        `),hu(),xC(167,`
        `),ls(168,`app-docs-example`,18),xC(169,`
          `),ls(170,`div`,9),xC(171,`
            `),Nm(172,`c-chip-input`,19),xC(173,`
          `),hu(),xC(174,`
          `),Nm(175,`c-chip-input`,20),xC(176,`
        `),hu(),xC(177,`
      `),hu(),xC(178,`
    `),hu(),xC(179,`

    `),ls(180,`c-card`,2),xC(181,`
      `),ls(182,`c-card-header`),xC(183,`
        `),ls(184,`strong`),xC(185,`Angular Chip Input`),hu(),xC(186,` `),ls(187,`small`),xC(188,`Form-friendly examples`),hu(),xC(189,`
      `),hu(),xC(190,`
      `),ls(191,`c-card-body`),xC(192,`
        `),ls(193,`p`,3),xC(194,`
          The component integrates well with ordinary forms, including helper text and predefined
          values.
        `),hu(),xC(195,`
        `),ls(196,`app-docs-example`,21),xC(197,`
          `),ls(198,`form`,22),xC(199,`
            `),ls(200,`div`,23),xC(201,`
              `),ls(202,`label`,24),xC(203,`Recipients`),hu(),xC(204,`
              `),Nm(205,`c-chip-input`,25),xC(206,`
              `),ls(207,`div`,26),xC(208,`Add one address at a time and press Enter.`),hu(),xC(209,`
            `),hu(),xC(210,`
            `),ls(211,`div`,23),xC(212,`
              `),ls(213,`label`,27),xC(214,`Categories`),hu(),xC(215,`
              `),Nm(216,`c-chip-input`,28),xC(217,`
            `),hu(),xC(218,`
          `),hu(),xC(219,`
        `),hu(),xC(220,`
      `),hu(),xC(221,`
    `),hu(),xC(222,`
  `),hu(),xC(223,`
`),hu()),c&2&&(lw(33),Mm(`value`,UC(12,C)),lw(26),Mm(`chipClassName`,f.issueClassName)(`value`,UC(13,A)),lw(34),Mm(`value`,UC(14,I)),lw(5),Mm(`value`,UC(15,F)),lw(3),Mm(`value`,UC(16,w)),lw(37),Mm(`value`,UC(17,k)),lw(34),Mm(`removable`,!1)(`value`,UC(18,D)),lw(3),Mm(`value`,UC(19,T)),lw(30),Mm(`value`,UC(20,L)),lw(11),Mm(`value`,UC(21,N)))},dependencies:[U2,I1,Io,t1,xo,$,c,E2,jy,V2],encapsulation:2})}};export{g as AppChipInputComponent};
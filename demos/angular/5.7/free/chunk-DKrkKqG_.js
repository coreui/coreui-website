import{t as E}from"./chunk-quTrUvb-.js";import{t as c}from"./chunk-BY_9wwqj.js";import{$t as S,Hr as kle,Mt as Oe,Vt as Ple,Yi as vn,_ as DU,_t as Mle,ct as L$1,i as A$1,k as F$1,kn as Za,ln as UU,pa as ye,pn as Vle,t as $,vn as Xa}from"./main-LBLQAUVY.js";var C=()=>[`JavaScript`,`TypeScript`,`Accessibility`];var A=()=>[`Feature`,`Approved`,`Needs review`,`Blocking`];var I=()=>[`HTML`];var F=()=>[`JavaScript`];var w=()=>[`TypeScript`];var k=()=>[`Angular`,`Vite`];var D=()=>[`Read only`,`Locked`];var T=()=>[`JavaScript`,`TypeScript`];var L=()=>[`olivia@coreui.io`,`ethan@coreui.io`];var N=()=>[`Product`,`Design`,`Docs`];var g=class m{constructor(){this.#e={Approved:`chip-success`,Blocking:`chip-danger`,Feature:`chip-primary`,"Needs review":`chip-warning`};this.issueClassName=p=>this.#e[p]??``}#e;static{this.ɵfac=function(c){return new(c||m)}}static{this.ɵcmp=A$1({type:m,selectors:[[`app-chip-input`]],decls:224,vars:22,consts:[[`xs`,`12`],[`href`,`forms/chip-input`,`title`,`Chip Input`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/chip-input#basic-example`],[`label`,`Skills:`,`placeholder`,`Add a skill...`,3,`value`],[`href`,`forms/chip-input#variants`],[`aria-label`,`Issue labels`,`placeholder`,`Add label...`,3,`chipClassName`,`value`],[`href`,`forms/chip-input#sizes`],[1,`mb-3`],[`label`,`Small`,`size`,`sm`,`placeholder`,`Add small tag...`,3,`value`],[`label`,`Default`,`placeholder`,`Add default tag...`,3,`value`],[`label`,`Large`,`size`,`lg`,`placeholder`,`Add large tag...`,3,`value`],[`href`,`forms/chip-input#empty-state`],[`aria-label`,`Tags`,`placeholder`,`Start typing tags...`],[`cLabel`,``,`for`,`techStackInput`],[`id`,`techStackInput`,`aria-describedby`,`techStackHint`,`placeholder`,`Add package...`,3,`value`],[`id`,`techStackHint`,`cFormText`,``],[`href`,`forms/chip-input#disabled`],[`aria-label`,`Locked tags`,`disabled`,``,`placeholder`,`Input disabled`,3,`removable`,`value`],[`aria-label`,`Languages`,`readonly`,``,`placeholder`,`Read-only values`,3,`value`],[`href`,`forms/chip-input#with-label`],[1,`row`,`g-3`],[1,`col-12`],[`cLabel`,``,`for`,`recipientsInput`],[`id`,`recipientsInput`,`aria-describedby`,`recipientsHint`,`placeholder`,`Add email...`,3,`value`],[`id`,`recipientsHint`,`cFormText`,``],[`cLabel`,``,`for`,`categoriesInput`],[`id`,`categoriesInput`,`chipClassName`,`chip-outline`,`placeholder`,`Add category...`,3,`value`]],template:function(c,f){c&1&&(F$1(0,`c-row`),ye(1,`
  `),F$1(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F$1(6,`c-card`,2),ye(7,`
      `),F$1(8,`c-card-header`),ye(9,`
        `),F$1(10,`strong`),ye(11,`Angular Chip Input`),L$1(),ye(12,` `),F$1(13,`small`),ye(14,`Basic example`),L$1(),ye(15,`
      `),L$1(),ye(16,`
      `),F$1(17,`c-card-body`),ye(18,`
        `),F$1(19,`p`,3),ye(20,`
          Chip input lets users enter multiple values in one field. Use the
          `),F$1(21,`code`),ye(22,`c-chip-input`),L$1(),ye(23,` component with inputs like `),F$1(24,`code`),ye(25,`placeholder`),L$1(),ye(26,` and
          `),F$1(27,`code`),ye(28,`value`),L$1(),ye(29,`.
        `),L$1(),ye(30,`
        `),F$1(31,`app-docs-example`,4),ye(32,`
          `),Oe(33,`c-chip-input`,5),ye(34,`
        `),L$1(),ye(35,`
      `),L$1(),ye(36,`
    `),L$1(),ye(37,`

    `),F$1(38,`c-card`,2),ye(39,`
      `),F$1(40,`c-card-header`),ye(41,`
        `),F$1(42,`strong`),ye(43,`Angular Chip Input`),L$1(),ye(44,` `),F$1(45,`small`),ye(46,`Variants`),L$1(),ye(47,`
      `),L$1(),ye(48,`
      `),F$1(49,`c-card-body`),ye(50,`
        `),F$1(51,`p`,3),ye(52,`
          Use the `),F$1(53,`code`),ye(54,`chipClassName`),L$1(),ye(55,` input to apply contextual chip styles, which is handy
          for labels, issue types, or priorities.
        `),L$1(),ye(56,`
        `),F$1(57,`app-docs-example`,6),ye(58,`
          `),Oe(59,`c-chip-input`,7),ye(60,`
        `),L$1(),ye(61,`
      `),L$1(),ye(62,`
    `),L$1(),ye(63,`

    `),F$1(64,`c-card`,2),ye(65,`
      `),F$1(66,`c-card-header`),ye(67,`
        `),F$1(68,`strong`),ye(69,`Angular Chip Input`),L$1(),ye(70,` `),F$1(71,`small`),ye(72,`Sizes`),L$1(),ye(73,`
      `),L$1(),ye(74,`
      `),F$1(75,`c-card-body`),ye(76,`
        `),F$1(77,`p`,3),ye(78,`
          Use the `),F$1(79,`code`),ye(80,`size`),L$1(),ye(81,` input with `),F$1(82,`code`),ye(83,`"sm"`),L$1(),ye(84,` or `),F$1(85,`code`),ye(86,`"lg"`),L$1(),ye(87,` to align the
          field with surrounding form controls.
        `),L$1(),ye(88,`
        `),F$1(89,`app-docs-example`,8),ye(90,`
          `),F$1(91,`div`,9),ye(92,`
            `),Oe(93,`c-chip-input`,10),ye(94,`
          `),L$1(),ye(95,`
          `),F$1(96,`div`,9),ye(97,`
            `),Oe(98,`c-chip-input`,11),ye(99,`
          `),L$1(),ye(100,`
          `),Oe(101,`c-chip-input`,12),ye(102,`
        `),L$1(),ye(103,`
      `),L$1(),ye(104,`
    `),L$1(),ye(105,`
  `),L$1(),ye(106,`

  `),F$1(107,`c-col`,0),ye(108,`
    `),F$1(109,`c-card`,2),ye(110,`
      `),F$1(111,`c-card-header`),ye(112,`
        `),F$1(113,`strong`),ye(114,`Angular Chip Input`),L$1(),ye(115,` `),F$1(116,`small`),ye(117,`Empty state and label`),L$1(),ye(118,`
      `),L$1(),ye(119,`
      `),F$1(120,`c-card-body`),ye(121,`
        `),F$1(122,`p`,3),ye(123,`
          You can start with an empty field or use a separate `),F$1(124,`code`),ye(125,`cLabel`),L$1(),ye(126,` for clearer form
          structure and accessibility.
        `),L$1(),ye(127,`
        `),F$1(128,`app-docs-example`,13),ye(129,`
          `),F$1(130,`div`,9),ye(131,`
            `),Oe(132,`c-chip-input`,14),ye(133,`
          `),L$1(),ye(134,`
          `),F$1(135,`label`,15),ye(136,`Tech stack`),L$1(),ye(137,`
          `),Oe(138,`c-chip-input`,16),ye(139,`
          `),F$1(140,`div`,17),ye(141,`Press Enter or comma to add a value.`),L$1(),ye(142,`
        `),L$1(),ye(143,`
      `),L$1(),ye(144,`
    `),L$1(),ye(145,`

    `),F$1(146,`c-card`,2),ye(147,`
      `),F$1(148,`c-card-header`),ye(149,`
        `),F$1(150,`strong`),ye(151,`Angular Chip Input`),L$1(),ye(152,` `),F$1(153,`small`),ye(154,`Disabled and readonly`),L$1(),ye(155,`
      `),L$1(),ye(156,`
      `),F$1(157,`c-card-body`),ye(158,`
        `),F$1(159,`p`,3),ye(160,`
          Use the `),F$1(161,`code`),ye(162,`disabled`),L$1(),ye(163,` input to block interaction entirely, or
          `),F$1(164,`code`),ye(165,`readonly`),L$1(),ye(166,` to keep values visible while preventing changes.
        `),L$1(),ye(167,`
        `),F$1(168,`app-docs-example`,18),ye(169,`
          `),F$1(170,`div`,9),ye(171,`
            `),Oe(172,`c-chip-input`,19),ye(173,`
          `),L$1(),ye(174,`
          `),Oe(175,`c-chip-input`,20),ye(176,`
        `),L$1(),ye(177,`
      `),L$1(),ye(178,`
    `),L$1(),ye(179,`

    `),F$1(180,`c-card`,2),ye(181,`
      `),F$1(182,`c-card-header`),ye(183,`
        `),F$1(184,`strong`),ye(185,`Angular Chip Input`),L$1(),ye(186,` `),F$1(187,`small`),ye(188,`Form-friendly examples`),L$1(),ye(189,`
      `),L$1(),ye(190,`
      `),F$1(191,`c-card-body`),ye(192,`
        `),F$1(193,`p`,3),ye(194,`
          The component integrates well with ordinary forms, including helper text and predefined
          values.
        `),L$1(),ye(195,`
        `),F$1(196,`app-docs-example`,21),ye(197,`
          `),F$1(198,`form`,22),ye(199,`
            `),F$1(200,`div`,23),ye(201,`
              `),F$1(202,`label`,24),ye(203,`Recipients`),L$1(),ye(204,`
              `),Oe(205,`c-chip-input`,25),ye(206,`
              `),F$1(207,`div`,26),ye(208,`Add one address at a time and press Enter.`),L$1(),ye(209,`
            `),L$1(),ye(210,`
            `),F$1(211,`div`,23),ye(212,`
              `),F$1(213,`label`,27),ye(214,`Categories`),L$1(),ye(215,`
              `),Oe(216,`c-chip-input`,28),ye(217,`
            `),L$1(),ye(218,`
          `),L$1(),ye(219,`
        `),L$1(),ye(220,`
      `),L$1(),ye(221,`
    `),L$1(),ye(222,`
  `),L$1(),ye(223,`
`),L$1()),c&2&&(S(33),$(`value`,vn(12,C)),S(26),$(`chipClassName`,f.issueClassName)(`value`,vn(13,A)),S(34),$(`value`,vn(14,I)),S(5),$(`value`,vn(15,F)),S(3),$(`value`,vn(16,w)),S(37),$(`value`,vn(17,k)),S(34),$(`removable`,!1)(`value`,vn(18,D)),S(3),$(`value`,vn(19,T)),S(30),$(`value`,vn(20,L)),S(11),$(`value`,vn(21,N)))},dependencies:[Vle,UU,Za,DU,Xa,E,c,Mle,kle,Ple],encapsulation:2})}};export{g as AppChipInputComponent};
import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{$i as vle,Cn as Za,E as Ele,Lr as kU,Ot as P,S as Dle,a as A,dn as Xa,h as Ce,l as B,vi as pU,zt as Re}from"./main-ZNGSRLVT.js";var S=class m{static{this.ɵfac=function(a){return new(a||m)}}static{this.ɵcmp=A({type:m,selectors:[[`app-ranges`]],decls:146,vars:0,consts:[[`xs`,`12`],[`href`,`forms/range`,`title`,`Range`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/range`],[`cLabel`,``,`for`,`customRange1`],[`cFormControl`,``,`id`,`customRange1`,`type`,`range`],[`href`,`forms/range#disabled`],[`cLabel`,``,`for`,`disabledRange`],[`cFormControl`,``,`disabled`,``,`id`,`disabledRange`,`type`,`range`],[`href`,`forms/range#min-and-max`],[`cLabel`,``,`for`,`customRange2`],[`cFormControl`,``,`id`,`customRange2`,`max`,`5`,`min`,`0`,`type`,`range`,`value`,`3`],[`href`,`forms/range#steps`],[`cLabel`,``,`for`,`customRange3`],[`cFormControl`,``,`id`,`customRange3`,`max`,`5`,`min`,`0`,`step`,`0.5`,`type`,`range`,`value`,`3`]],template:function(a,f){a&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Range`),B(),Ce(12,` `),Re(13,`small`),Ce(14,`
      `),B(),Ce(15,`
      `),P(16,`c-card-body`),Ce(17,`
        `),P(18,`p`,3),Ce(19,`
          Create custom `),P(20,`code`),Ce(21,`<input type="range">`),B(),Ce(22,` controls
          with `),P(23,`code`),Ce(24,`<input cFormControl type="range">`),B(),Ce(25,`.
        `),B(),Ce(26,`
        `),P(27,`app-docs-example`,4),Ce(28,`
          `),P(29,`label`,5),Ce(30,`Example range`),B(),Ce(31,`
          `),Re(32,`input`,6),Ce(33,`
        `),B(),Ce(34,`
      `),B(),Ce(35,`
    `),B(),Ce(36,`
  `),B(),Ce(37,`
  `),P(38,`c-col`,0),Ce(39,`
    `),P(40,`c-card`,2),Ce(41,`
      `),P(42,`c-card-header`),Ce(43,`
        `),P(44,`strong`),Ce(45,`Angular Range`),B(),Ce(46,` `),P(47,`small`),Ce(48,`Disabled`),B(),Ce(49,`
      `),B(),Ce(50,`
      `),P(51,`c-card-body`),Ce(52,`
        `),P(53,`p`,3),Ce(54,`
          Add the `),P(55,`code`),Ce(56,`disabled`),B(),Ce(57,` boolean attribute on an input to give it
          a grayed out appearance and remove pointer events.
        `),B(),Ce(58,`
        `),P(59,`app-docs-example`,7),Ce(60,`
          `),P(61,`label`,8),Ce(62,`Disabled range`),B(),Ce(63,`
          `),Re(64,`input`,9),Ce(65,`
        `),B(),Ce(66,`
      `),B(),Ce(67,`
    `),B(),Ce(68,`
  `),B(),Ce(69,`
  `),P(70,`c-col`,0),Ce(71,`
    `),P(72,`c-card`,2),Ce(73,`
      `),P(74,`c-card-header`),Ce(75,`
        `),P(76,`strong`),Ce(77,`Angular Range`),B(),Ce(78,` `),P(79,`small`),Ce(80,`Min and max`),B(),Ce(81,`
      `),B(),Ce(82,`
      `),P(83,`c-card-body`),Ce(84,`
        `),P(85,`p`,3),Ce(86,`
          Range inputs have implicit values for `),P(87,`code`),Ce(88,`min-0`),B(),Ce(89,` and
          `),P(90,`code`),Ce(91,`max-100`),B(),Ce(92,`, respectively.
          You may specify new values for those using the `),P(93,`code`),Ce(94,`min`),B(),Ce(95,` and
          `),P(96,`code`),Ce(97,`max`),B(),Ce(98,` attributes.
        `),B(),Ce(99,`
        `),P(100,`app-docs-example`,10),Ce(101,`
          `),P(102,`label`,11),Ce(103,`Example range`),B(),Ce(104,`
          `),Re(105,`input`,12),Ce(106,`
        `),B(),Ce(107,`
      `),B(),Ce(108,`
    `),B(),Ce(109,`
  `),B(),Ce(110,`
  `),P(111,`c-col`,0),Ce(112,`
    `),P(113,`c-card`,2),Ce(114,`
      `),P(115,`c-card-header`),Ce(116,`
        `),P(117,`strong`),Ce(118,`Angular Range`),B(),Ce(119,` `),P(120,`small`),Ce(121,`Steps`),B(),Ce(122,`
      `),B(),Ce(123,`
      `),P(124,`c-card-body`),Ce(125,`
        `),P(126,`p`,3),Ce(127,`
          By default, range inputs "snap" to integer values. To change
          this, you can specify a `),P(128,`code`),Ce(129,`step`),B(),Ce(130,` value. In the example below,
          we double the number of steps by using
          `),P(131,`code`),Ce(132,`step="0.5"`),B(),Ce(133,`.
        `),B(),Ce(134,`
        `),P(135,`app-docs-example`,13),Ce(136,`
          `),P(137,`label`,14),Ce(138,`Example range`),B(),Ce(139,`
          `),Re(140,`input`,15),Ce(141,`
        `),B(),Ce(142,`
      `),B(),Ce(143,`
    `),B(),Ce(144,`
  `),B(),Ce(145,`
`),B())},dependencies:[Ele,kU,Za,pU,Xa,E,Dle,vle,c],encapsulation:2})}};export{S as RangesComponent};
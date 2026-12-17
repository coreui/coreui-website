import"./chunk-BZWquFZV.js";import"./chunk-DE4RsJl4.js";import{t as $}from"./chunk-CABQj6r9.js";import{t as c}from"./chunk-D3SmajYK.js";import{Eo as xC,F as I1,Ia as hu,Mi as Nm,Ri as Pb,U as Jc,bt as U2,ir as t1,kn as jy,qa as ls,vr as xo,z as Io}from"./main-E24DCJEZ.js";var S=class m{static{this.ɵfac=function(a){return new(a||m)}}static{this.ɵcmp=Pb({type:m,selectors:[[`app-ranges`]],decls:146,vars:0,consts:[[`xs`,`12`],[`href`,`forms/range`,`title`,`Range`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/range`],[`cLabel`,``,`for`,`customRange1`],[`cFormControl`,``,`id`,`customRange1`,`type`,`range`],[`href`,`forms/range#disabled`],[`cLabel`,``,`for`,`disabledRange`],[`cFormControl`,``,`disabled`,``,`id`,`disabledRange`,`type`,`range`],[`href`,`forms/range#min-and-max`],[`cLabel`,``,`for`,`customRange2`],[`cFormControl`,``,`id`,`customRange2`,`max`,`5`,`min`,`0`,`type`,`range`,`value`,`3`],[`href`,`forms/range#steps`],[`cLabel`,``,`for`,`customRange3`],[`cFormControl`,``,`id`,`customRange3`,`max`,`5`,`min`,`0`,`step`,`0.5`,`type`,`range`,`value`,`3`]],template:function(a,f){a&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Range`),hu(),xC(12,` `),Nm(13,`small`),xC(14,`
      `),hu(),xC(15,`
      `),ls(16,`c-card-body`),xC(17,`
        `),ls(18,`p`,3),xC(19,`
          Create custom `),ls(20,`code`),xC(21,`<input type="range">`),hu(),xC(22,` controls
          with `),ls(23,`code`),xC(24,`<input cFormControl type="range">`),hu(),xC(25,`.
        `),hu(),xC(26,`
        `),ls(27,`app-docs-example`,4),xC(28,`
          `),ls(29,`label`,5),xC(30,`Example range`),hu(),xC(31,`
          `),Nm(32,`input`,6),xC(33,`
        `),hu(),xC(34,`
      `),hu(),xC(35,`
    `),hu(),xC(36,`
  `),hu(),xC(37,`
  `),ls(38,`c-col`,0),xC(39,`
    `),ls(40,`c-card`,2),xC(41,`
      `),ls(42,`c-card-header`),xC(43,`
        `),ls(44,`strong`),xC(45,`Angular Range`),hu(),xC(46,` `),ls(47,`small`),xC(48,`Disabled`),hu(),xC(49,`
      `),hu(),xC(50,`
      `),ls(51,`c-card-body`),xC(52,`
        `),ls(53,`p`,3),xC(54,`
          Add the `),ls(55,`code`),xC(56,`disabled`),hu(),xC(57,` boolean attribute on an input to give it
          a grayed out appearance and remove pointer events.
        `),hu(),xC(58,`
        `),ls(59,`app-docs-example`,7),xC(60,`
          `),ls(61,`label`,8),xC(62,`Disabled range`),hu(),xC(63,`
          `),Nm(64,`input`,9),xC(65,`
        `),hu(),xC(66,`
      `),hu(),xC(67,`
    `),hu(),xC(68,`
  `),hu(),xC(69,`
  `),ls(70,`c-col`,0),xC(71,`
    `),ls(72,`c-card`,2),xC(73,`
      `),ls(74,`c-card-header`),xC(75,`
        `),ls(76,`strong`),xC(77,`Angular Range`),hu(),xC(78,` `),ls(79,`small`),xC(80,`Min and max`),hu(),xC(81,`
      `),hu(),xC(82,`
      `),ls(83,`c-card-body`),xC(84,`
        `),ls(85,`p`,3),xC(86,`
          Range inputs have implicit values for `),ls(87,`code`),xC(88,`min-0`),hu(),xC(89,` and
          `),ls(90,`code`),xC(91,`max-100`),hu(),xC(92,`, respectively.
          You may specify new values for those using the `),ls(93,`code`),xC(94,`min`),hu(),xC(95,` and
          `),ls(96,`code`),xC(97,`max`),hu(),xC(98,` attributes.
        `),hu(),xC(99,`
        `),ls(100,`app-docs-example`,10),xC(101,`
          `),ls(102,`label`,11),xC(103,`Example range`),hu(),xC(104,`
          `),Nm(105,`input`,12),xC(106,`
        `),hu(),xC(107,`
      `),hu(),xC(108,`
    `),hu(),xC(109,`
  `),hu(),xC(110,`
  `),ls(111,`c-col`,0),xC(112,`
    `),ls(113,`c-card`,2),xC(114,`
      `),ls(115,`c-card-header`),xC(116,`
        `),ls(117,`strong`),xC(118,`Angular Range`),hu(),xC(119,` `),ls(120,`small`),xC(121,`Steps`),hu(),xC(122,`
      `),hu(),xC(123,`
      `),ls(124,`c-card-body`),xC(125,`
        `),ls(126,`p`,3),xC(127,`
          By default, range inputs "snap" to integer values. To change
          this, you can specify a `),ls(128,`code`),xC(129,`step`),hu(),xC(130,` value. In the example below,
          we double the number of steps by using
          `),ls(131,`code`),xC(132,`step="0.5"`),hu(),xC(133,`.
        `),hu(),xC(134,`
        `),ls(135,`app-docs-example`,13),xC(136,`
          `),ls(137,`label`,14),xC(138,`Example range`),hu(),xC(139,`
          `),Nm(140,`input`,15),xC(141,`
        `),hu(),xC(142,`
      `),hu(),xC(143,`
    `),hu(),xC(144,`
  `),hu(),xC(145,`
`),hu())},dependencies:[U2,I1,Io,t1,xo,$,jy,Jc,c],encapsulation:2})}};export{S as RangesComponent};
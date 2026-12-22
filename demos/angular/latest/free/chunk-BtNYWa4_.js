import{t as E}from"./chunk-quTrUvb-.js";import{t as c}from"./chunk-BY_9wwqj.js";import{Hr as kle,Mt as Oe,_ as DU,ct as L,i as A,k as F,kn as Za,ln as UU,pa as ye,pn as Vle,s as Ale,vn as Xa}from"./main-LBLQAUVY.js";var S=class m{static{this.ɵfac=function(a){return new(a||m)}}static{this.ɵcmp=A({type:m,selectors:[[`app-ranges`]],decls:146,vars:0,consts:[[`xs`,`12`],[`href`,`forms/range`,`title`,`Range`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/range`],[`cLabel`,``,`for`,`customRange1`],[`cFormControl`,``,`id`,`customRange1`,`type`,`range`],[`href`,`forms/range#disabled`],[`cLabel`,``,`for`,`disabledRange`],[`cFormControl`,``,`disabled`,``,`id`,`disabledRange`,`type`,`range`],[`href`,`forms/range#min-and-max`],[`cLabel`,``,`for`,`customRange2`],[`cFormControl`,``,`id`,`customRange2`,`max`,`5`,`min`,`0`,`type`,`range`,`value`,`3`],[`href`,`forms/range#steps`],[`cLabel`,``,`for`,`customRange3`],[`cFormControl`,``,`id`,`customRange3`,`max`,`5`,`min`,`0`,`step`,`0.5`,`type`,`range`,`value`,`3`]],template:function(a,f){a&1&&(F(0,`c-row`),ye(1,`
  `),F(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F(6,`c-card`,2),ye(7,`
      `),F(8,`c-card-header`),ye(9,`
        `),F(10,`strong`),ye(11,`Angular Range`),L(),ye(12,` `),Oe(13,`small`),ye(14,`
      `),L(),ye(15,`
      `),F(16,`c-card-body`),ye(17,`
        `),F(18,`p`,3),ye(19,`
          Create custom `),F(20,`code`),ye(21,`<input type="range">`),L(),ye(22,` controls
          with `),F(23,`code`),ye(24,`<input cFormControl type="range">`),L(),ye(25,`.
        `),L(),ye(26,`
        `),F(27,`app-docs-example`,4),ye(28,`
          `),F(29,`label`,5),ye(30,`Example range`),L(),ye(31,`
          `),Oe(32,`input`,6),ye(33,`
        `),L(),ye(34,`
      `),L(),ye(35,`
    `),L(),ye(36,`
  `),L(),ye(37,`
  `),F(38,`c-col`,0),ye(39,`
    `),F(40,`c-card`,2),ye(41,`
      `),F(42,`c-card-header`),ye(43,`
        `),F(44,`strong`),ye(45,`Angular Range`),L(),ye(46,` `),F(47,`small`),ye(48,`Disabled`),L(),ye(49,`
      `),L(),ye(50,`
      `),F(51,`c-card-body`),ye(52,`
        `),F(53,`p`,3),ye(54,`
          Add the `),F(55,`code`),ye(56,`disabled`),L(),ye(57,` boolean attribute on an input to give it
          a grayed out appearance and remove pointer events.
        `),L(),ye(58,`
        `),F(59,`app-docs-example`,7),ye(60,`
          `),F(61,`label`,8),ye(62,`Disabled range`),L(),ye(63,`
          `),Oe(64,`input`,9),ye(65,`
        `),L(),ye(66,`
      `),L(),ye(67,`
    `),L(),ye(68,`
  `),L(),ye(69,`
  `),F(70,`c-col`,0),ye(71,`
    `),F(72,`c-card`,2),ye(73,`
      `),F(74,`c-card-header`),ye(75,`
        `),F(76,`strong`),ye(77,`Angular Range`),L(),ye(78,` `),F(79,`small`),ye(80,`Min and max`),L(),ye(81,`
      `),L(),ye(82,`
      `),F(83,`c-card-body`),ye(84,`
        `),F(85,`p`,3),ye(86,`
          Range inputs have implicit values for `),F(87,`code`),ye(88,`min-0`),L(),ye(89,` and
          `),F(90,`code`),ye(91,`max-100`),L(),ye(92,`, respectively.
          You may specify new values for those using the `),F(93,`code`),ye(94,`min`),L(),ye(95,` and
          `),F(96,`code`),ye(97,`max`),L(),ye(98,` attributes.
        `),L(),ye(99,`
        `),F(100,`app-docs-example`,10),ye(101,`
          `),F(102,`label`,11),ye(103,`Example range`),L(),ye(104,`
          `),Oe(105,`input`,12),ye(106,`
        `),L(),ye(107,`
      `),L(),ye(108,`
    `),L(),ye(109,`
  `),L(),ye(110,`
  `),F(111,`c-col`,0),ye(112,`
    `),F(113,`c-card`,2),ye(114,`
      `),F(115,`c-card-header`),ye(116,`
        `),F(117,`strong`),ye(118,`Angular Range`),L(),ye(119,` `),F(120,`small`),ye(121,`Steps`),L(),ye(122,`
      `),L(),ye(123,`
      `),F(124,`c-card-body`),ye(125,`
        `),F(126,`p`,3),ye(127,`
          By default, range inputs "snap" to integer values. To change
          this, you can specify a `),F(128,`code`),ye(129,`step`),L(),ye(130,` value. In the example below,
          we double the number of steps by using
          `),F(131,`code`),ye(132,`step="0.5"`),L(),ye(133,`.
        `),L(),ye(134,`
        `),F(135,`app-docs-example`,13),ye(136,`
          `),F(137,`label`,14),ye(138,`Example range`),L(),ye(139,`
          `),Oe(140,`input`,15),ye(141,`
        `),L(),ye(142,`
      `),L(),ye(143,`
    `),L(),ye(144,`
  `),L(),ye(145,`
`),L())},dependencies:[Vle,UU,Za,DU,Xa,E,kle,Ale,c],encapsulation:2})}};export{S as RangesComponent};
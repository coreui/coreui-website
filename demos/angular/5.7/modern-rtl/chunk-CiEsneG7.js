import"./chunk-5aCa4hGp.js";import"./chunk-DrefuK_A.js";import{t as $}from"./chunk-CBO1h6w3.js";import{t as c}from"./chunk-DVq_x4BF.js";import{Fa as hu,Mt as X2,Sn as i1,Va as kC,ln as ed,ni as Am,u as $y,vr as xo,vt as T1,xa as cs,yi as Hb,z as Io}from"./main-C4HXYAOP.js";var S=class m{static{this.ɵfac=function(a){return new(a||m)}}static{this.ɵcmp=Hb({type:m,selectors:[[`app-ranges`]],decls:146,vars:0,consts:[[`xs`,`12`],[`href`,`forms/range`,`title`,`Range`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/range`],[`cLabel`,``,`for`,`customRange1`],[`cFormControl`,``,`id`,`customRange1`,`type`,`range`],[`href`,`forms/range#disabled`],[`cLabel`,``,`for`,`disabledRange`],[`cFormControl`,``,`disabled`,``,`id`,`disabledRange`,`type`,`range`],[`href`,`forms/range#min-and-max`],[`cLabel`,``,`for`,`customRange2`],[`cFormControl`,``,`id`,`customRange2`,`max`,`5`,`min`,`0`,`type`,`range`,`value`,`3`],[`href`,`forms/range#steps`],[`cLabel`,``,`for`,`customRange3`],[`cFormControl`,``,`id`,`customRange3`,`max`,`5`,`min`,`0`,`step`,`0.5`,`type`,`range`,`value`,`3`]],template:function(a,f){a&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Range`),hu(),kC(12,` `),Am(13,`small`),kC(14,`
      `),hu(),kC(15,`
      `),cs(16,`c-card-body`),kC(17,`
        `),cs(18,`p`,3),kC(19,`
          Create custom `),cs(20,`code`),kC(21,`<input type="range">`),hu(),kC(22,` controls
          with `),cs(23,`code`),kC(24,`<input cFormControl type="range">`),hu(),kC(25,`.
        `),hu(),kC(26,`
        `),cs(27,`app-docs-example`,4),kC(28,`
          `),cs(29,`label`,5),kC(30,`Example range`),hu(),kC(31,`
          `),Am(32,`input`,6),kC(33,`
        `),hu(),kC(34,`
      `),hu(),kC(35,`
    `),hu(),kC(36,`
  `),hu(),kC(37,`
  `),cs(38,`c-col`,0),kC(39,`
    `),cs(40,`c-card`,2),kC(41,`
      `),cs(42,`c-card-header`),kC(43,`
        `),cs(44,`strong`),kC(45,`Angular Range`),hu(),kC(46,` `),cs(47,`small`),kC(48,`Disabled`),hu(),kC(49,`
      `),hu(),kC(50,`
      `),cs(51,`c-card-body`),kC(52,`
        `),cs(53,`p`,3),kC(54,`
          Add the `),cs(55,`code`),kC(56,`disabled`),hu(),kC(57,` boolean attribute on an input to give it
          a grayed out appearance and remove pointer events.
        `),hu(),kC(58,`
        `),cs(59,`app-docs-example`,7),kC(60,`
          `),cs(61,`label`,8),kC(62,`Disabled range`),hu(),kC(63,`
          `),Am(64,`input`,9),kC(65,`
        `),hu(),kC(66,`
      `),hu(),kC(67,`
    `),hu(),kC(68,`
  `),hu(),kC(69,`
  `),cs(70,`c-col`,0),kC(71,`
    `),cs(72,`c-card`,2),kC(73,`
      `),cs(74,`c-card-header`),kC(75,`
        `),cs(76,`strong`),kC(77,`Angular Range`),hu(),kC(78,` `),cs(79,`small`),kC(80,`Min and max`),hu(),kC(81,`
      `),hu(),kC(82,`
      `),cs(83,`c-card-body`),kC(84,`
        `),cs(85,`p`,3),kC(86,`
          Range inputs have implicit values for `),cs(87,`code`),kC(88,`min-0`),hu(),kC(89,` and
          `),cs(90,`code`),kC(91,`max-100`),hu(),kC(92,`, respectively.
          You may specify new values for those using the `),cs(93,`code`),kC(94,`min`),hu(),kC(95,` and
          `),cs(96,`code`),kC(97,`max`),hu(),kC(98,` attributes.
        `),hu(),kC(99,`
        `),cs(100,`app-docs-example`,10),kC(101,`
          `),cs(102,`label`,11),kC(103,`Example range`),hu(),kC(104,`
          `),Am(105,`input`,12),kC(106,`
        `),hu(),kC(107,`
      `),hu(),kC(108,`
    `),hu(),kC(109,`
  `),hu(),kC(110,`
  `),cs(111,`c-col`,0),kC(112,`
    `),cs(113,`c-card`,2),kC(114,`
      `),cs(115,`c-card-header`),kC(116,`
        `),cs(117,`strong`),kC(118,`Angular Range`),hu(),kC(119,` `),cs(120,`small`),kC(121,`Steps`),hu(),kC(122,`
      `),hu(),kC(123,`
      `),cs(124,`c-card-body`),kC(125,`
        `),cs(126,`p`,3),kC(127,`
          By default, range inputs "snap" to integer values. To change
          this, you can specify a `),cs(128,`code`),kC(129,`step`),hu(),kC(130,` value. In the example below,
          we double the number of steps by using
          `),cs(131,`code`),kC(132,`step="0.5"`),hu(),kC(133,`.
        `),hu(),kC(134,`
        `),cs(135,`app-docs-example`,13),kC(136,`
          `),cs(137,`label`,14),kC(138,`Example range`),hu(),kC(139,`
          `),Am(140,`input`,15),kC(141,`
        `),hu(),kC(142,`
      `),hu(),kC(143,`
    `),hu(),kC(144,`
  `),hu(),kC(145,`
`),hu())},dependencies:[X2,T1,Io,i1,xo,$,$y,ed,c],encapsulation:2})}};export{S as RangesComponent};
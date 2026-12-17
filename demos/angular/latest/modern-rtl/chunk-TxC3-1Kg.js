import"./chunk-CTb7Nlz1.js";import"./chunk-DQNnDvuy.js";import{t as $}from"./chunk-CiMGT2Zq.js";import{t as c}from"./chunk-CJmHgwjQ.js";import{Ai as Mm,Eo as xC,F as I1,Ia as hu,Mi as Nm,Ri as Pb,Ya as lw,Yi as UC,_t as SV,bt as U2,ir as t1,qa as ls,vr as xo,z as Io}from"./main-3WCCSBT3.js";var h=()=>[`Low`,`Medium`,`High`];var b=()=>[25,75];var C=()=>[20,40];var R=()=>[20,40,60];var w=()=>[20,40,60,80];var F=()=>[20,80];var _=()=>[20,80,100];var v=()=>[50,75];var A=()=>[`Start`,`Middle`,`End`];var M=()=>[30,70];var y=class m{static{this.ɵfac=function(d){return new(d||m)}}static{this.ɵcmp=Pb({type:m,selectors:[[`app-range-sliders`]],decls:194,vars:24,consts:[[`xs`,`12`],[`href`,`forms/range-slider/`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[1,`bg-body`,`border`,`rounded`,`p-3`],[3,`labels`,`value`],[`href`,`forms/range-slider/#multiple-handles`],[1,`bg-body`,`border`,`rounded`],[3,`value`],[`href`,`forms/range-slider/#vertical-range-slider`],[1,`d-flex`,`bg-body`,`border`,`rounded`],[`vertical`,``,3,`value`],[`href`,`forms/range-slider/#min-and-max`],[`max`,`150`,`min`,`-50`,3,`value`],[`href`,`forms/range-slider/#distance`],[`distance`,`10`,3,`value`],[`href`,`forms/range-slider/#labels`]],template:function(d,D){d&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Range Slider`),hu(),xC(12,`
      `),hu(),xC(13,`
      `),ls(14,`c-card-body`),xC(15,`
        `),ls(16,`p`,3),xC(17,`
          The Angular Range Slider component allows users to select a value or range of values within a predefined range. Unlike the standard
          `),ls(18,`code`),xC(19,`<input type="range">`),hu(),xC(20,`, the Range Slider offers enhanced customization options, including multiple handles, labels, tooltips, and vertical orientation. It ensures consistent styling across browsers and provides a rich set of features for advanced use cases.
        `),hu(),xC(21,`
        `),ls(22,`app-docs-example`,1),xC(23,`
          `),ls(24,`div`,4),xC(25,`
            `),Nm(26,`c-range-slider`,5),xC(27,`
          `),hu(),xC(28,`
        `),hu(),xC(29,`
      `),hu(),xC(30,`
    `),hu(),xC(31,`
    `),ls(32,`c-card`,2),xC(33,`
      `),ls(34,`c-card-header`),xC(35,`
        `),ls(36,`strong`),xC(37,`Angular Range Slider`),hu(),xC(38,` `),ls(39,`small`),xC(40,`Multiple handles`),hu(),xC(41,`
      `),hu(),xC(42,`
      `),ls(43,`c-card-body`),xC(44,`
        `),ls(45,`p`,3),xC(46,`
          Enable multiple handles to allow the selection of a range or/and multiple values.
        `),hu(),xC(47,`
        `),ls(48,`app-docs-example`,6),xC(49,`
          `),ls(50,`div`,7),xC(51,`
            `),Nm(52,`c-range-slider`,8),xC(53,`
            `),Nm(54,`c-range-slider`,8),xC(55,`
            `),Nm(56,`c-range-slider`,8),xC(57,`
          `),hu(),xC(58,`
        `),hu(),xC(59,`
      `),hu(),xC(60,`
    `),hu(),xC(61,`
    `),ls(62,`c-card`,2),xC(63,`
      `),ls(64,`c-card-header`),xC(65,`
        `),ls(66,`strong`),xC(67,`Angular Range Slider`),hu(),xC(68,` `),ls(69,`small`),xC(70,`Vertical`),hu(),xC(71,`
      `),hu(),xC(72,`
      `),ls(73,`c-card-body`),xC(74,`
        `),ls(75,`p`,3),xC(76,`
          Rotate the slider to a vertical orientation.
        `),hu(),xC(77,`
        `),ls(78,`app-docs-example`,9),xC(79,`
          `),ls(80,`div`,10),xC(81,`
            `),Nm(82,`c-range-slider`,11),xC(83,`
            `),Nm(84,`c-range-slider`,11),xC(85,`
            `),Nm(86,`c-range-slider`,11),xC(87,`
          `),hu(),xC(88,`
        `),hu(),xC(89,`
      `),hu(),xC(90,`
    `),hu(),xC(91,`
    `),ls(92,`c-card`,2),xC(93,`
      `),ls(94,`c-card-header`),xC(95,`
        `),ls(96,`strong`),xC(97,`Angular Range Slider`),hu(),xC(98,` `),ls(99,`small`),xC(100,`Min and Max`),hu(),xC(101,`
      `),hu(),xC(102,`
      `),ls(103,`c-card-body`),xC(104,`
        `),ls(105,`p`,3),xC(106,`
          Angular Range Slider component has implicit values for `),ls(107,`code`),xC(108,`min`),hu(),xC(109,` and `),ls(110,`code`),xC(111,`max`),hu(),xC(112,` - `),ls(113,`code`),xC(114,`0`),hu(),xC(115,` and `),ls(116,`code`),xC(117,`100`),hu(),xC(118,`, respectively. You may specify new values for those using the `),ls(119,`code`),xC(120,`min`),hu(),xC(121,` and `),ls(122,`code`),xC(123,`max`),hu(),xC(124,` attributes.
        `),hu(),xC(125,`
        `),ls(126,`app-docs-example`,12),xC(127,`
          `),ls(128,`div`,7),xC(129,`
            `),Nm(130,`c-range-slider`,13),xC(131,`
            `),Nm(132,`c-range-slider`,13),xC(133,`
          `),hu(),xC(134,`
        `),hu(),xC(135,`
      `),hu(),xC(136,`
    `),hu(),xC(137,`
    `),ls(138,`c-card`,2),xC(139,`
      `),ls(140,`c-card-header`),xC(141,`
        `),ls(142,`strong`),xC(143,`Angular Range Slider`),hu(),xC(144,` `),ls(145,`small`),xC(146,`Distance`),hu(),xC(147,`
      `),hu(),xC(148,`
      `),ls(149,`c-card-body`),xC(150,`
        `),ls(151,`p`,3),xC(152,`
          Sets the minimum distance between multiple slider handles by setting `),ls(153,`code`),xC(154,`distance`),hu(),xC(155,` and ensures that the handles do not overlap or get too close.
        `),hu(),xC(156,`
        `),ls(157,`app-docs-example`,14),xC(158,`
          `),ls(159,`div`,7),xC(160,`
            `),Nm(161,`c-range-slider`,15),xC(162,`
          `),hu(),xC(163,`
        `),hu(),xC(164,`
      `),hu(),xC(165,`
    `),hu(),xC(166,`
    `),ls(167,`c-card`,2),xC(168,`
      `),ls(169,`c-card-header`),xC(170,`
        `),ls(171,`strong`),xC(172,`Angular Range Slider`),hu(),xC(173,` `),ls(174,`small`),xC(175,`Labels`),hu(),xC(176,`
      `),hu(),xC(177,`
      `),ls(178,`c-card-body`),xC(179,`
        `),ls(180,`p`,3),xC(181,`
          Add labels to specific points on the slider for better context. If you provide an array of strings, as in the example below, then labels will be spaced at equal distances from the beginning to the end of the slider.
        `),hu(),xC(182,`
        `),ls(183,`app-docs-example`,16),xC(184,`
          `),ls(185,`div`,4),xC(186,`
            `),Nm(187,`c-range-slider`,5),xC(188,`
          `),hu(),xC(189,`
        `),hu(),xC(190,`
      `),hu(),xC(191,`
    `),hu(),xC(192,`
  `),hu(),xC(193,`
`),hu()),d&2&&(lw(26),Mm(`labels`,UC(13,h))(`value`,UC(14,b)),lw(26),Mm(`value`,UC(15,C)),lw(2),Mm(`value`,UC(16,R)),lw(2),Mm(`value`,UC(17,w)),lw(26),Mm(`value`,20),lw(2),Mm(`value`,UC(18,F)),lw(2),Mm(`value`,UC(19,_)),lw(44),Mm(`value`,50),lw(2),Mm(`value`,UC(20,v)),lw(29),Mm(`value`,UC(21,v)),lw(26),Mm(`labels`,UC(22,A))(`value`,UC(23,M)))},dependencies:[xo,Io,t1,I1,c,$,SV,U2],styles:[`[_nghost-%COMP%]   .range-slider[_ngcontent-%COMP%]{padding:.7rem}`]})}};export{y as RangeSlidersComponent};
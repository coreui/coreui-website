import"./chunk-B2XvlwvJ.js";import"./chunk-AfW_uq7t.js";import{t as $}from"./chunk-h2adk7tt.js";import{t as c}from"./chunk-De3hCG7w.js";import{Fa as hu,Mo as zC,Mt as X2,Sn as i1,Va as kC,io as pw,ko as xm,ni as Am,vr as xo,vt as T1,w as EV,xa as cs,yi as Hb,z as Io}from"./main-DXEJTZZI.js";var h=()=>[`Low`,`Medium`,`High`];var b=()=>[25,75];var C=()=>[20,40];var R=()=>[20,40,60];var w=()=>[20,40,60,80];var F=()=>[20,80];var _=()=>[20,80,100];var v=()=>[50,75];var A=()=>[`Start`,`Middle`,`End`];var M=()=>[30,70];var y=class m{static{this.ɵfac=function(d){return new(d||m)}}static{this.ɵcmp=Hb({type:m,selectors:[[`app-range-sliders`]],decls:194,vars:24,consts:[[`xs`,`12`],[`href`,`forms/range-slider/`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[1,`bg-body`,`border`,`rounded`,`p-3`],[3,`labels`,`value`],[`href`,`forms/range-slider/#multiple-handles`],[1,`bg-body`,`border`,`rounded`],[3,`value`],[`href`,`forms/range-slider/#vertical-range-slider`],[1,`d-flex`,`bg-body`,`border`,`rounded`],[`vertical`,``,3,`value`],[`href`,`forms/range-slider/#min-and-max`],[`max`,`150`,`min`,`-50`,3,`value`],[`href`,`forms/range-slider/#distance`],[`distance`,`10`,3,`value`],[`href`,`forms/range-slider/#labels`]],template:function(d,D){d&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Range Slider`),hu(),kC(12,`
      `),hu(),kC(13,`
      `),cs(14,`c-card-body`),kC(15,`
        `),cs(16,`p`,3),kC(17,`
          The Angular Range Slider component allows users to select a value or range of values within a predefined range. Unlike the standard
          `),cs(18,`code`),kC(19,`<input type="range">`),hu(),kC(20,`, the Range Slider offers enhanced customization options, including multiple handles, labels, tooltips, and vertical orientation. It ensures consistent styling across browsers and provides a rich set of features for advanced use cases.
        `),hu(),kC(21,`
        `),cs(22,`app-docs-example`,1),kC(23,`
          `),cs(24,`div`,4),kC(25,`
            `),Am(26,`c-range-slider`,5),kC(27,`
          `),hu(),kC(28,`
        `),hu(),kC(29,`
      `),hu(),kC(30,`
    `),hu(),kC(31,`
    `),cs(32,`c-card`,2),kC(33,`
      `),cs(34,`c-card-header`),kC(35,`
        `),cs(36,`strong`),kC(37,`Angular Range Slider`),hu(),kC(38,` `),cs(39,`small`),kC(40,`Multiple handles`),hu(),kC(41,`
      `),hu(),kC(42,`
      `),cs(43,`c-card-body`),kC(44,`
        `),cs(45,`p`,3),kC(46,`
          Enable multiple handles to allow the selection of a range or/and multiple values.
        `),hu(),kC(47,`
        `),cs(48,`app-docs-example`,6),kC(49,`
          `),cs(50,`div`,7),kC(51,`
            `),Am(52,`c-range-slider`,8),kC(53,`
            `),Am(54,`c-range-slider`,8),kC(55,`
            `),Am(56,`c-range-slider`,8),kC(57,`
          `),hu(),kC(58,`
        `),hu(),kC(59,`
      `),hu(),kC(60,`
    `),hu(),kC(61,`
    `),cs(62,`c-card`,2),kC(63,`
      `),cs(64,`c-card-header`),kC(65,`
        `),cs(66,`strong`),kC(67,`Angular Range Slider`),hu(),kC(68,` `),cs(69,`small`),kC(70,`Vertical`),hu(),kC(71,`
      `),hu(),kC(72,`
      `),cs(73,`c-card-body`),kC(74,`
        `),cs(75,`p`,3),kC(76,`
          Rotate the slider to a vertical orientation.
        `),hu(),kC(77,`
        `),cs(78,`app-docs-example`,9),kC(79,`
          `),cs(80,`div`,10),kC(81,`
            `),Am(82,`c-range-slider`,11),kC(83,`
            `),Am(84,`c-range-slider`,11),kC(85,`
            `),Am(86,`c-range-slider`,11),kC(87,`
          `),hu(),kC(88,`
        `),hu(),kC(89,`
      `),hu(),kC(90,`
    `),hu(),kC(91,`
    `),cs(92,`c-card`,2),kC(93,`
      `),cs(94,`c-card-header`),kC(95,`
        `),cs(96,`strong`),kC(97,`Angular Range Slider`),hu(),kC(98,` `),cs(99,`small`),kC(100,`Min and Max`),hu(),kC(101,`
      `),hu(),kC(102,`
      `),cs(103,`c-card-body`),kC(104,`
        `),cs(105,`p`,3),kC(106,`
          Angular Range Slider component has implicit values for `),cs(107,`code`),kC(108,`min`),hu(),kC(109,` and `),cs(110,`code`),kC(111,`max`),hu(),kC(112,` - `),cs(113,`code`),kC(114,`0`),hu(),kC(115,` and `),cs(116,`code`),kC(117,`100`),hu(),kC(118,`, respectively. You may specify new values for those using the `),cs(119,`code`),kC(120,`min`),hu(),kC(121,` and `),cs(122,`code`),kC(123,`max`),hu(),kC(124,` attributes.
        `),hu(),kC(125,`
        `),cs(126,`app-docs-example`,12),kC(127,`
          `),cs(128,`div`,7),kC(129,`
            `),Am(130,`c-range-slider`,13),kC(131,`
            `),Am(132,`c-range-slider`,13),kC(133,`
          `),hu(),kC(134,`
        `),hu(),kC(135,`
      `),hu(),kC(136,`
    `),hu(),kC(137,`
    `),cs(138,`c-card`,2),kC(139,`
      `),cs(140,`c-card-header`),kC(141,`
        `),cs(142,`strong`),kC(143,`Angular Range Slider`),hu(),kC(144,` `),cs(145,`small`),kC(146,`Distance`),hu(),kC(147,`
      `),hu(),kC(148,`
      `),cs(149,`c-card-body`),kC(150,`
        `),cs(151,`p`,3),kC(152,`
          Sets the minimum distance between multiple slider handles by setting `),cs(153,`code`),kC(154,`distance`),hu(),kC(155,` and ensures that the handles do not overlap or get too close.
        `),hu(),kC(156,`
        `),cs(157,`app-docs-example`,14),kC(158,`
          `),cs(159,`div`,7),kC(160,`
            `),Am(161,`c-range-slider`,15),kC(162,`
          `),hu(),kC(163,`
        `),hu(),kC(164,`
      `),hu(),kC(165,`
    `),hu(),kC(166,`
    `),cs(167,`c-card`,2),kC(168,`
      `),cs(169,`c-card-header`),kC(170,`
        `),cs(171,`strong`),kC(172,`Angular Range Slider`),hu(),kC(173,` `),cs(174,`small`),kC(175,`Labels`),hu(),kC(176,`
      `),hu(),kC(177,`
      `),cs(178,`c-card-body`),kC(179,`
        `),cs(180,`p`,3),kC(181,`
          Add labels to specific points on the slider for better context. If you provide an array of strings, as in the example below, then labels will be spaced at equal distances from the beginning to the end of the slider.
        `),hu(),kC(182,`
        `),cs(183,`app-docs-example`,16),kC(184,`
          `),cs(185,`div`,4),kC(186,`
            `),Am(187,`c-range-slider`,5),kC(188,`
          `),hu(),kC(189,`
        `),hu(),kC(190,`
      `),hu(),kC(191,`
    `),hu(),kC(192,`
  `),hu(),kC(193,`
`),hu()),d&2&&(pw(26),xm(`labels`,zC(13,h))(`value`,zC(14,b)),pw(26),xm(`value`,zC(15,C)),pw(2),xm(`value`,zC(16,R)),pw(2),xm(`value`,zC(17,w)),pw(26),xm(`value`,20),pw(2),xm(`value`,zC(18,F)),pw(2),xm(`value`,zC(19,_)),pw(44),xm(`value`,50),pw(2),xm(`value`,zC(20,v)),pw(29),xm(`value`,zC(21,v)),pw(26),xm(`labels`,zC(22,A))(`value`,zC(23,M)))},dependencies:[xo,Io,i1,T1,c,$,EV,X2],styles:[`[_nghost-%COMP%]   .range-slider[_ngcontent-%COMP%]{padding:.7rem}`]})}};export{y as RangeSlidersComponent};
import"./chunk-tSvBUe9U.js";import"./chunk-Ce1ZhDuZ.js";import{t as $}from"./chunk-CzpH0kqc.js";import{t as c}from"./chunk-B7t_lKdF.js";import{Ai as Mm,B as Ip,Eo as xC,F as I1,Ia as hu,Mi as Nm,Pi as Nt,Ri as Pb,Ya as lw,bt as U2,dt as R1,ir as t1,mi as Eu,qa as ls,vr as xo,z as Io,zt as _V}from"./main-I222MYF3.js";var f=class s{constructor(){this.value=Nt(10);this.variant=Nt(void 0);setTimeout(()=>{this.value.set(100),this.variant.set(`striped`)},3e3)}static{this.ɵfac=function(l){return new(l||s)}}static{this.ɵcmp=Pb({type:s,selectors:[[`app-progress`]],decls:300,vars:37,consts:[[`xs`,`12`],[`href`,`components/progress`,`title`,`Progress`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress`],[`href`,`components/progress`],[1,`mb-3`,3,`value`],[`animated`,``,1,`mb-3`,3,`value`,`variant`],[1,`mb-3`],[3,`value`],[`href`,`components/progress#labels`],[`href`,`components/progress#height`],[`height`,`1`,1,`mb-3`,3,`value`],[`height`,`3`,1,`mb-3`,3,`value`],[`height`,`5`,1,`mb-3`,3,`value`],[`height`,`7`,1,`mb-3`,3,`value`],[`height`,`11`,1,`mb-3`,3,`value`],[`height`,`13`,1,`mb-3`,3,`value`],[`height`,`17`,1,`mb-3`,3,`value`],[`height`,`19`,1,`mb-3`,3,`value`],[`thin`,``,1,`mb-3`,3,`value`],[1,`mb-3`,2,`height`,`2rem`,3,`value`],[`href`,`components/progress#backgrounds`],[`color`,`success-gradient`,1,`mb-3`,3,`value`],[`color`,`info-gradient`,1,`mb-3`,3,`value`],[`color`,`warning-gradient`,1,`mb-3`,3,`value`],[`color`,`danger-gradient`,1,`mb-3`,3,`value`],[`href`,`components/progress#multiple-bars`],[`color`,`primary`,1,`mb-3`,3,`value`],[`color`,`info`,1,`mb-3`,3,`value`],[`color`,`danger-gradient`],[`color`,`success-gradient`,3,`value`],[`color`,`info-gradient`,3,`value`],[`href`,`components/progress#striped`],[`color`,`success`,`variant`,`striped`,1,`mb-3`,3,`value`],[`color`,`info`,`variant`,`striped`,1,`mb-3`,3,`value`],[`color`,`warning`,`variant`,`striped`,1,`mb-3`,3,`value`],[`color`,`danger`,`variant`,`striped`,1,`mb-3`,3,`value`],[`href`,`components/progress#animated-stripes`],[`animated`,``,`color`,`success`,`variant`,`striped`,1,`mb-3`,3,`value`],[`animated`,``,`color`,`info`,`variant`,`striped`,1,`mb-3`,3,`value`],[`animated`,``,`color`,`warning`,`variant`,`striped`,1,`mb-3`,3,`value`],[`animated`,``,`color`,`danger`,`variant`,`striped`,1,`mb-3`,3,`value`]],template:function(l,o){l&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Progress`),hu(),xC(12,` `),ls(13,`small`),xC(14,`Basic example`),hu(),xC(15,`
      `),hu(),xC(16,`
      `),ls(17,`c-card-body`),xC(18,`
        `),ls(19,`p`,3),xC(20,`
          Progress components are built with two HTML elements, some CSS to set the width, and a
          few attributes. We don't use
          `),ls(21,`a`,4),xC(22,`
            the HTML5 `),ls(23,`code`),xC(24,`<progress>`),hu(),xC(25,` element
          `),hu(),xC(26,`
          , ensuring you can stack progress bars, animate them, and place text labels over them.
        `),hu(),xC(27,`
        `),ls(28,`app-docs-example`,5),xC(29,`
          `),Nm(30,`c-progress`,6),xC(31,`
          `),Nm(32,`c-progress`,6),xC(33,`
          `),Nm(34,`c-progress`,6),xC(35,`
          `),Nm(36,`c-progress`,6),xC(37,`
          `),ls(38,`c-progress`,7),xC(39),hu(),xC(40,`
          `),Nm(41,`hr`),xC(42,`
          `),ls(43,`c-progress`,8),xC(44,`
            `),ls(45,`c-progress-bar`,9),xC(46,`33%`),hu(),xC(47,`
          `),hu(),xC(48,`

        `),hu(),xC(49,`
      `),hu(),xC(50,`
    `),hu(),xC(51,`
  `),hu(),xC(52,`
  `),ls(53,`c-col`,0),xC(54,`
    `),ls(55,`c-card`,2),xC(56,`
      `),ls(57,`c-card-header`),xC(58,`
        `),ls(59,`strong`),xC(60,`Angular Progress`),hu(),xC(61,` `),ls(62,`small`),xC(63,`Labels`),hu(),xC(64,`
      `),hu(),xC(65,`
      `),ls(66,`c-card-body`),xC(67,`
        `),ls(68,`p`,3),xC(69,`
          Add labels to your progress bars by placing text as
          `),ls(70,`code`),xC(71,`<c-progress>`),hu(),xC(72,` content.
        `),hu(),xC(73,`
        `),ls(74,`app-docs-example`,10),xC(75,`
          `),ls(76,`c-progress`,6),xC(77,`25%`),hu(),xC(78,`
        `),hu(),xC(79,`
      `),hu(),xC(80,`
    `),hu(),xC(81,`
  `),hu(),xC(82,`
  `),ls(83,`c-col`,0),xC(84,`
    `),ls(85,`c-card`,2),xC(86,`
      `),ls(87,`c-card-header`),xC(88,`
        `),ls(89,`strong`),xC(90,`Angular Progress`),hu(),xC(91,` `),ls(92,`small`),xC(93,`Height`),hu(),xC(94,`
      `),hu(),xC(95,`
      `),ls(96,`c-card-body`),xC(97,`
        `),ls(98,`p`,3),xC(99,`
          We only set a `),ls(100,`code`),xC(101,`height`),hu(),xC(102,` value on the `),ls(103,`code`),xC(104,`<c-progress>`),hu(),xC(105,`, so if
          you change that value, the inner `),ls(106,`code`),xC(107,`<c-progress-bar>`),hu(),xC(108,` will automatically
          resize accordingly.
        `),hu(),xC(109,`
        `),ls(110,`app-docs-example`,11),xC(111,`
          `),Nm(112,`c-progress`,12),xC(113,`
          `),Nm(114,`c-progress`,13),xC(115,`
          `),Nm(116,`c-progress`,14),xC(117,`
          `),Nm(118,`c-progress`,15),xC(119,`
          `),Nm(120,`c-progress`,16),xC(121,`
          `),Nm(122,`c-progress`,17),xC(123,`
          `),Nm(124,`c-progress`,18),xC(125,`
          `),Nm(126,`c-progress`,19),xC(127,`
          `),Nm(128,`c-progress`,20),xC(129,`
          `),Nm(130,`c-progress`,21),xC(131,`
        `),hu(),xC(132,`
      `),hu(),xC(133,`
    `),hu(),xC(134,`
  `),hu(),xC(135,`
  `),ls(136,`c-col`,0),xC(137,`
    `),ls(138,`c-card`,2),xC(139,`
      `),ls(140,`c-card-header`),xC(141,`
        `),ls(142,`strong`),xC(143,`Angular Progress`),hu(),xC(144,` `),ls(145,`small`),xC(146,`Backgrounds`),hu(),xC(147,`
      `),hu(),xC(148,`
      `),ls(149,`c-card-body`),xC(150,`
        `),ls(151,`p`,3),xC(152,`
          Use `),ls(153,`code`),xC(154,`color`),hu(),xC(155,` prop to change the appearance of individual progress bars.
        `),hu(),xC(156,`
        `),ls(157,`app-docs-example`,22),xC(158,`
          `),Nm(159,`c-progress`,23),xC(160,`
          `),Nm(161,`c-progress`,24),xC(162,`
          `),Nm(163,`c-progress`,25),xC(164,`
          `),Nm(165,`c-progress`,26),xC(166,`
        `),hu(),xC(167,`
      `),hu(),xC(168,`
    `),hu(),xC(169,`
  `),hu(),xC(170,`
  `),ls(171,`c-col`,0),xC(172,`
    `),ls(173,`c-card`,2),xC(174,`
      `),ls(175,`c-card-header`),xC(176,`
        `),ls(177,`strong`),xC(178,`Angular Progress`),hu(),xC(179,` `),ls(180,`small`),xC(181,`Multiple bars`),hu(),xC(182,`
      `),hu(),xC(183,`
      `),ls(184,`c-card-body`),xC(185,`
        `),ls(186,`p`,3),xC(187,`
          Include multiple progress bars in a progress component if you need.
        `),hu(),xC(188,`
        `),ls(189,`app-docs-example`,27),xC(190,`
          `),ls(191,`c-progress-stacked`),xC(192,`
            `),ls(193,`c-progress`,28),xC(194,`15%`),hu(),xC(195,`
            `),ls(196,`c-progress`,29),xC(197,`30%`),hu(),xC(198,`
            `),ls(199,`c-progress`,6),xC(200,`
              `),ls(201,`c-progress-bar`,30),xC(202,`20%`),hu(),xC(203,`
            `),hu(),xC(204,`
          `),hu(),xC(205,`
          `),Nm(206,`hr`),xC(207,`
          `),ls(208,`c-progress`,8),xC(209,`
            `),ls(210,`c-progress-bar`,9),xC(211,`15`),hu(),xC(212,`
            `),ls(213,`c-progress-bar`,31),xC(214,`30`),hu(),xC(215,`
            `),ls(216,`c-progress-bar`,32),xC(217,`20`),hu(),xC(218,`
          `),hu(),xC(219,`
        `),hu(),xC(220,`
      `),hu(),xC(221,`
    `),hu(),xC(222,`
  `),hu(),xC(223,`
  `),ls(224,`c-col`,0),xC(225,`
    `),ls(226,`c-card`,2),xC(227,`
      `),ls(228,`c-card-header`),xC(229,`
        `),ls(230,`strong`),xC(231,`Angular Progress`),hu(),xC(232,` `),ls(233,`small`),xC(234,`Striped`),hu(),xC(235,`
      `),hu(),xC(236,`
      `),ls(237,`c-card-body`),xC(238,`
        `),ls(239,`p`,3),xC(240,`
          Add `),ls(241,`code`),xC(242,`variant="striped"`),hu(),xC(243,` to any `),ls(244,`code`),xC(245,`<c-progress>`),hu(),xC(246,` to
          apply a stripe via CSS gradient over the progress bar's background color.
        `),hu(),xC(247,`
        `),ls(248,`app-docs-example`,33),xC(249,`
          `),Nm(250,`c-progress`,34),xC(251,`
          `),Nm(252,`c-progress`,35),xC(253,`
          `),Nm(254,`c-progress`,36),xC(255,`
          `),Nm(256,`c-progress`,37),xC(257,`
        `),hu(),xC(258,`
      `),hu(),xC(259,`
    `),hu(),xC(260,`
  `),hu(),xC(261,`
  `),ls(262,`c-col`,0),xC(263,`
    `),ls(264,`c-card`,2),xC(265,`
      `),ls(266,`c-card-header`),xC(267,`
        `),ls(268,`strong`),xC(269,`Angular Progress`),hu(),xC(270,` `),ls(271,`small`),xC(272,`Animated stripes`),hu(),xC(273,`
      `),hu(),xC(274,`
      `),ls(275,`c-card-body`),xC(276,`
        `),ls(277,`p`,3),xC(278,`
          The striped gradient can also be animated. Add `),ls(279,`code`),xC(280,`[animated]="true"`),hu(),xC(281,` property to
          `),ls(282,`code`),xC(283,`<c-progress>`),hu(),xC(284,` to animate the stripes right to left via CSS3
          animations.
        `),hu(),xC(285,`
        `),ls(286,`app-docs-example`,38),xC(287,`
          `),Nm(288,`c-progress`,39),xC(289,`
          `),Nm(290,`c-progress`,40),xC(291,`
          `),Nm(292,`c-progress`,41),xC(293,`
          `),Nm(294,`c-progress`,42),xC(295,`
        `),hu(),xC(296,`
      `),hu(),xC(297,`
    `),hu(),xC(298,`
  `),hu(),xC(299,`
`),hu()),l&2&&(lw(30),Mm(`value`,0),lw(2),Mm(`value`,25),lw(2),Mm(`value`,50),lw(2),Mm(`value`,75),lw(2),Mm(`value`,o.value())(`variant`,o.variant()),lw(),Eu(``,o.value(),`%`),lw(6),Mm(`value`,33),lw(31),Mm(`value`,25),lw(36),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(2),Mm(`value`,25),lw(29),Mm(`value`,25),lw(2),Mm(`value`,50),lw(2),Mm(`value`,75),lw(2),Mm(`value`,100),lw(28),Mm(`value`,15),lw(3),Mm(`value`,30),lw(3),Mm(`value`,20),lw(11),Mm(`value`,15),lw(3),Mm(`value`,30),lw(3),Mm(`value`,20),lw(34),Mm(`value`,25),lw(2),Mm(`value`,50),lw(2),Mm(`value`,75),lw(2),Mm(`value`,100),lw(32),Mm(`value`,25),lw(2),Mm(`value`,50),lw(2),Mm(`value`,75),lw(2),Mm(`value`,100))},dependencies:[U2,I1,Io,t1,xo,$,R1,_V,Ip,c],encapsulation:2})}};export{f as AppProgressComponent};
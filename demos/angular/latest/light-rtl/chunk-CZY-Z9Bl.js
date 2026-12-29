import"./chunk-D0iszDdU.js";import"./chunk-BM4s-TPJ.js";import{t as $}from"./chunk-BSzEhNAm.js";import{t as c}from"./chunk-DdxGMUO6.js";import{At as XE,Cn as j2,In as n0,It as Yu,L as Io,La as kC,Mt as Y2,Oo as zC,P as I1,Qn as t1,Qr as Am,Tn as jy,To as xm,U as KC,W as Ku,_a as cs,an as e0,at as Q2,ea as Ym,eo as pw,hi as Hb,hr as xo,ja as hu,ln as ed,qn as qy,ur as wM,xt as V2}from"./main-LQR23YFV.js";var G=()=>({g:2});var O=class m{static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=Hb({type:m,selectors:[[`app-floating-labels`]],decls:274,vars:5,consts:[[`xs`,`12`],[`href`,`forms/floating-labels`,`title`,`Floating Labels`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/floating-labels`],[1,`mb-3`,3,`cFormFloating`],[`cFormControl`,``,`id`,`floatingInput`,`placeholder`,`name@example.com`,`type`,`email`],[`cLabel`,``,`for`,`floatingInput`],[`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingPassword`,`placeholder`,`Password`,`type`,`password`],[`cLabel`,``,`for`,`floatingPassword`],[`cForm`,``,`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingInputValue`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`test@example.com`],[`cLabel`,``,`for`,`floatingInputValue`],[`href`,`forms/floating-labels#textareas`],[`cFormControl`,``,`id`,`floatingTextarea`,`placeholder`,`Leave a comment here`,`type`,`text`],[`cLabel`,``,`for`,`floatingTextarea`],[`cFormControl`,``,`id`,`floatingTextarea2`,`placeholder`,`Leave a comment here`],[`cLabel`,``,`for`,`floatingTextarea2`],[`href`,`forms/floating-labels#selects`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelect`],[`value`,`1`],[`value`,`2`],[`value`,`3`],[`cLabel`,``,`for`,`floatingSelect`],[`href`,`forms/floating-labels#layout`],[3,`gutter`],[`md`,``],[`cFormControl`,``,`id`,`floatingInputGrid`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`email@example.com`],[`cLabel`,``,`for`,`floatingInputGrid`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelectGrid`],[`cLabel`,``,`for`,`floatingSelectGrid`]],template:function(l,P){l&1&&(cs(0,`c-row`),kC(1,`
  `),cs(2,`c-col`,0),kC(3,`
    `),Am(4,`app-docs-components`,1),kC(5,`
    `),cs(6,`c-card`,2),kC(7,`
      `),cs(8,`c-card-header`),kC(9,`
        `),cs(10,`strong`),kC(11,`Angular Floating labels`),hu(),kC(12,`
      `),hu(),kC(13,`
      `),cs(14,`c-card-body`),kC(15,`
        `),cs(16,`p`,3),kC(17,`
          Wrap a pair of `),cs(18,`code`),kC(19,`<cFormControl>`),hu(),kC(20,` and `),cs(21,`code`),kC(22,`<label>`),hu(),kC(23,`
          elements in `),cs(24,`code`),kC(25,`cFormControl`),hu(),kC(26,` to enable floating labels with textual form
          fields. A `),cs(27,`code`),kC(28,`placeholder`),hu(),kC(29,` is required on each `),cs(30,`code`),kC(31,`<input>`),hu(),kC(32,`
          as our method of CSS-only floating labels uses the `),cs(33,`code`),kC(34,`:placeholder-shown`),hu(),kC(35,`
          pseudo-element. Also note that the `),cs(36,`code`),kC(37,`<cFormControl>`),hu(),kC(38,` must come first so
          we can utilize a sibling selector (e.g., `),cs(39,`code`),kC(40,`~`),hu(),kC(41,`).
        `),hu(),kC(42,`
        `),cs(43,`app-docs-example`,4),kC(44,`
          `),cs(45,`div`,5),kC(46,`
            `),Am(47,`input`,6),kC(48,`
            `),cs(49,`label`,7),kC(50,`Email address`),hu(),kC(51,`
          `),hu(),kC(52,`
          `),cs(53,`div`,8),kC(54,`
            `),Am(55,`input`,9),kC(56,`
            `),cs(57,`label`,10),kC(58,`Password`),hu(),kC(59,`
          `),hu(),kC(60,`
        `),hu(),kC(61,`
        `),cs(62,`p`,3),kC(63,`
          When there's a `),cs(64,`code`),kC(65,`value`),hu(),kC(66,` already defined, `),cs(67,`code`),kC(68,`<label>`),hu(),kC(69,`
          s will automatically adjust to their floated position.
        `),hu(),kC(70,`
        `),cs(71,`app-docs-example`,4),kC(72,`
          `),cs(73,`form`,11),kC(74,`
            `),Am(75,`input`,12),kC(76,`
            `),cs(77,`label`,13),kC(78,`Input with value`),hu(),kC(79,`
          `),hu(),kC(80,`
        `),hu(),kC(81,`
      `),hu(),kC(82,`
    `),hu(),kC(83,`
  `),hu(),kC(84,`
  `),cs(85,`c-col`,0),kC(86,`
    `),cs(87,`c-card`,2),kC(88,`
      `),cs(89,`c-card-header`),kC(90,`
        `),cs(91,`strong`),kC(92,`Angular Floating labels`),hu(),kC(93,` `),cs(94,`small`),kC(95,`Textareas`),hu(),kC(96,`
      `),hu(),kC(97,`
      `),cs(98,`c-card-body`),kC(99,`
        `),cs(100,`p`,3),kC(101,`
          By default, `),cs(102,`code`),kC(103,`<textarea>`),hu(),kC(104,`s will be the same height as
          `),cs(105,`code`),kC(106,`<input>`),hu(),kC(107,`s.
        `),hu(),kC(108,`
        `),cs(109,`app-docs-example`,14),kC(110,`
          `),cs(111,`div`,8),kC(112,`
            `),Am(113,`textarea`,15),kC(114,`
            `),cs(115,`label`,16),kC(116,`Comments`),hu(),kC(117,`
          `),hu(),kC(118,`
        `),hu(),kC(119,`
        `),cs(120,`p`,3),kC(121,`
          To set a custom height on your `),cs(122,`code`),kC(123,`<textarea>`),hu(),kC(124,`, do not use the
          `),cs(125,`code`),kC(126,`rows`),hu(),kC(127,` attribute. Instead, set an explicit `),cs(128,`code`),kC(129,`height`),hu(),kC(130,` (either
          inline or via custom CSS).
        `),hu(),kC(131,`
        `),cs(132,`app-docs-example`,14),kC(133,`
          `),cs(134,`div`,8),kC(135,`
            `),Am(136,`textarea`,17),kC(137,`
            `),cs(138,`label`,18),kC(139,`Comments`),hu(),kC(140,`
          `),hu(),kC(141,`
        `),hu(),kC(142,`
      `),hu(),kC(143,`
    `),hu(),kC(144,`
  `),hu(),kC(145,`
  `),cs(146,`c-col`,0),kC(147,`
    `),cs(148,`c-card`,2),kC(149,`
      `),cs(150,`c-card-header`),kC(151,`
        `),cs(152,`strong`),kC(153,`Angular Floating labels`),hu(),kC(154,` `),cs(155,`small`),kC(156,`Selects`),hu(),kC(157,`
      `),hu(),kC(158,`
      `),cs(159,`c-card-body`),kC(160,`
        `),cs(161,`p`,3),kC(162,`
          Other than `),cs(163,`code`),kC(164,`<input>`),hu(),kC(165,`, floating labels are only available on
          `),cs(166,`code`),kC(167,`<cSelect>`),hu(),kC(168,`s. They work in the same way, but unlike
          `),cs(169,`code`),kC(170,`<input>`),hu(),kC(171,`s, they'll always show the
          `),cs(172,`code`),kC(173,`<label>`),hu(),kC(174,` in its floated state.
          `),cs(175,`strong`),kC(176,`
            Selects with `),cs(177,`code`),kC(178,`size`),hu(),kC(179,` and `),cs(180,`code`),kC(181,`multiple`),hu(),kC(182,` are not supported.
          `),hu(),kC(183,`
        `),hu(),kC(184,`
        `),cs(185,`app-docs-example`,19),kC(186,`
          `),cs(187,`div`,8),kC(188,`
            `),cs(189,`select`,20),kC(190,`
              `),cs(191,`option`),kC(192,`Open this select menu`),hu(),kC(193,`
              `),cs(194,`option`,21),kC(195,`One`),hu(),kC(196,`
              `),cs(197,`option`,22),kC(198,`Two`),hu(),kC(199,`
              `),cs(200,`option`,23),kC(201,`Three`),hu(),kC(202,`
            `),hu(),kC(203,`
            `),cs(204,`label`,24),kC(205,`Works with selects`),hu(),kC(206,`
          `),hu(),kC(207,`
        `),hu(),kC(208,`
      `),hu(),kC(209,`
    `),hu(),kC(210,`
  `),hu(),kC(211,`
  `),cs(212,`c-col`,0),kC(213,`
    `),cs(214,`c-card`,2),kC(215,`
      `),cs(216,`c-card-header`),kC(217,`
        `),cs(218,`strong`),kC(219,`Angular Floating labels`),hu(),kC(220,` `),cs(221,`small`),kC(222,`Layout`),hu(),kC(223,`
      `),hu(),kC(224,`
      `),cs(225,`c-card-body`),kC(226,`
        `),cs(227,`p`,3),kC(228,`
          When working with the CoreUI for Bootstrap grid system, be sure to place form elements
          within column classes.
        `),hu(),kC(229,`
        `),cs(230,`app-docs-example`,25),kC(231,`
          `),cs(232,`c-row`,26),kC(233,`
            `),cs(234,`c-col`,27),kC(235,`
              `),cs(236,`div`,8),kC(237,`
                `),Am(238,`input`,28),kC(239,`
                `),cs(240,`label`,29),kC(241,`Email address`),hu(),kC(242,`
              `),hu(),kC(243,`
            `),hu(),kC(244,`
            `),cs(245,`c-col`,27),kC(246,`
              `),cs(247,`div`,8),kC(248,`
                `),cs(249,`select`,30),kC(250,`
                  `),cs(251,`option`),kC(252,`Open this select menu`),hu(),kC(253,`
                  `),cs(254,`option`,21),kC(255,`One`),hu(),kC(256,`
                  `),cs(257,`option`,22),kC(258,`Two`),hu(),kC(259,`
                  `),cs(260,`option`,23),kC(261,`Three`),hu(),kC(262,`
                `),hu(),kC(263,`
                `),cs(264,`label`,31),kC(265,`Works with selects`),hu(),kC(266,`
              `),hu(),kC(267,`
            `),hu(),kC(268,`
          `),hu(),kC(269,`
        `),hu(),kC(270,`
      `),hu(),kC(271,`
    `),hu(),kC(272,`
  `),hu(),kC(273,`
`),hu()),l&2&&(pw(45),xm(`cFormFloating`,!0),pw(91),Ym(`height`,100,`px`),pw(96),xm(`gutter`,zC(4,G)))},dependencies:[Y2,I1,Io,t1,xo,$,j2,ed,jy,Yu,XE,e0,n0,KC,Ku,wM,V2,qy,Q2,c],encapsulation:2})}};export{O as FloatingLabelsComponent};
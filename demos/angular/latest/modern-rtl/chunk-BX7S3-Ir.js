import"./chunk-CTb7Nlz1.js";import"./chunk-DQNnDvuy.js";import{t as $}from"./chunk-CiMGT2Zq.js";import{t as c}from"./chunk-CJmHgwjQ.js";import{$n as qy,A as Gu,Ai as Mm,Bn as n0,Cr as z2,Eo as xC,F as I1,Ia as hu,K as KC,Mi as Nm,Mo as zm,Ot as Wu,Ri as Pb,T as F2,U as Jc,Ya as lw,Yi as UC,bt as U2,ir as t1,it as O2,k as GE,kn as jy,mr as wM,on as e0,qa as ls,vr as xo,z as Io}from"./main-3WCCSBT3.js";var G=()=>({g:2});var O=class m{static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=Pb({type:m,selectors:[[`app-floating-labels`]],decls:274,vars:5,consts:[[`xs`,`12`],[`href`,`forms/floating-labels`,`title`,`Floating Labels`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/floating-labels`],[1,`mb-3`,3,`cFormFloating`],[`cFormControl`,``,`id`,`floatingInput`,`placeholder`,`name@example.com`,`type`,`email`],[`cLabel`,``,`for`,`floatingInput`],[`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingPassword`,`placeholder`,`Password`,`type`,`password`],[`cLabel`,``,`for`,`floatingPassword`],[`cForm`,``,`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingInputValue`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`test@example.com`],[`cLabel`,``,`for`,`floatingInputValue`],[`href`,`forms/floating-labels#textareas`],[`cFormControl`,``,`id`,`floatingTextarea`,`placeholder`,`Leave a comment here`,`type`,`text`],[`cLabel`,``,`for`,`floatingTextarea`],[`cFormControl`,``,`id`,`floatingTextarea2`,`placeholder`,`Leave a comment here`],[`cLabel`,``,`for`,`floatingTextarea2`],[`href`,`forms/floating-labels#selects`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelect`],[`value`,`1`],[`value`,`2`],[`value`,`3`],[`cLabel`,``,`for`,`floatingSelect`],[`href`,`forms/floating-labels#layout`],[3,`gutter`],[`md`,``],[`cFormControl`,``,`id`,`floatingInputGrid`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`email@example.com`],[`cLabel`,``,`for`,`floatingInputGrid`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelectGrid`],[`cLabel`,``,`for`,`floatingSelectGrid`]],template:function(l,P){l&1&&(ls(0,`c-row`),xC(1,`
  `),ls(2,`c-col`,0),xC(3,`
    `),Nm(4,`app-docs-components`,1),xC(5,`
    `),ls(6,`c-card`,2),xC(7,`
      `),ls(8,`c-card-header`),xC(9,`
        `),ls(10,`strong`),xC(11,`Angular Floating labels`),hu(),xC(12,`
      `),hu(),xC(13,`
      `),ls(14,`c-card-body`),xC(15,`
        `),ls(16,`p`,3),xC(17,`
          Wrap a pair of `),ls(18,`code`),xC(19,`<cFormControl>`),hu(),xC(20,` and `),ls(21,`code`),xC(22,`<label>`),hu(),xC(23,`
          elements in `),ls(24,`code`),xC(25,`cFormControl`),hu(),xC(26,` to enable floating labels with textual form
          fields. A `),ls(27,`code`),xC(28,`placeholder`),hu(),xC(29,` is required on each `),ls(30,`code`),xC(31,`<input>`),hu(),xC(32,`
          as our method of CSS-only floating labels uses the `),ls(33,`code`),xC(34,`:placeholder-shown`),hu(),xC(35,`
          pseudo-element. Also note that the `),ls(36,`code`),xC(37,`<cFormControl>`),hu(),xC(38,` must come first so
          we can utilize a sibling selector (e.g., `),ls(39,`code`),xC(40,`~`),hu(),xC(41,`).
        `),hu(),xC(42,`
        `),ls(43,`app-docs-example`,4),xC(44,`
          `),ls(45,`div`,5),xC(46,`
            `),Nm(47,`input`,6),xC(48,`
            `),ls(49,`label`,7),xC(50,`Email address`),hu(),xC(51,`
          `),hu(),xC(52,`
          `),ls(53,`div`,8),xC(54,`
            `),Nm(55,`input`,9),xC(56,`
            `),ls(57,`label`,10),xC(58,`Password`),hu(),xC(59,`
          `),hu(),xC(60,`
        `),hu(),xC(61,`
        `),ls(62,`p`,3),xC(63,`
          When there's a `),ls(64,`code`),xC(65,`value`),hu(),xC(66,` already defined, `),ls(67,`code`),xC(68,`<label>`),hu(),xC(69,`
          s will automatically adjust to their floated position.
        `),hu(),xC(70,`
        `),ls(71,`app-docs-example`,4),xC(72,`
          `),ls(73,`form`,11),xC(74,`
            `),Nm(75,`input`,12),xC(76,`
            `),ls(77,`label`,13),xC(78,`Input with value`),hu(),xC(79,`
          `),hu(),xC(80,`
        `),hu(),xC(81,`
      `),hu(),xC(82,`
    `),hu(),xC(83,`
  `),hu(),xC(84,`
  `),ls(85,`c-col`,0),xC(86,`
    `),ls(87,`c-card`,2),xC(88,`
      `),ls(89,`c-card-header`),xC(90,`
        `),ls(91,`strong`),xC(92,`Angular Floating labels`),hu(),xC(93,` `),ls(94,`small`),xC(95,`Textareas`),hu(),xC(96,`
      `),hu(),xC(97,`
      `),ls(98,`c-card-body`),xC(99,`
        `),ls(100,`p`,3),xC(101,`
          By default, `),ls(102,`code`),xC(103,`<textarea>`),hu(),xC(104,`s will be the same height as
          `),ls(105,`code`),xC(106,`<input>`),hu(),xC(107,`s.
        `),hu(),xC(108,`
        `),ls(109,`app-docs-example`,14),xC(110,`
          `),ls(111,`div`,8),xC(112,`
            `),Nm(113,`textarea`,15),xC(114,`
            `),ls(115,`label`,16),xC(116,`Comments`),hu(),xC(117,`
          `),hu(),xC(118,`
        `),hu(),xC(119,`
        `),ls(120,`p`,3),xC(121,`
          To set a custom height on your `),ls(122,`code`),xC(123,`<textarea>`),hu(),xC(124,`, do not use the
          `),ls(125,`code`),xC(126,`rows`),hu(),xC(127,` attribute. Instead, set an explicit `),ls(128,`code`),xC(129,`height`),hu(),xC(130,` (either
          inline or via custom CSS).
        `),hu(),xC(131,`
        `),ls(132,`app-docs-example`,14),xC(133,`
          `),ls(134,`div`,8),xC(135,`
            `),Nm(136,`textarea`,17),xC(137,`
            `),ls(138,`label`,18),xC(139,`Comments`),hu(),xC(140,`
          `),hu(),xC(141,`
        `),hu(),xC(142,`
      `),hu(),xC(143,`
    `),hu(),xC(144,`
  `),hu(),xC(145,`
  `),ls(146,`c-col`,0),xC(147,`
    `),ls(148,`c-card`,2),xC(149,`
      `),ls(150,`c-card-header`),xC(151,`
        `),ls(152,`strong`),xC(153,`Angular Floating labels`),hu(),xC(154,` `),ls(155,`small`),xC(156,`Selects`),hu(),xC(157,`
      `),hu(),xC(158,`
      `),ls(159,`c-card-body`),xC(160,`
        `),ls(161,`p`,3),xC(162,`
          Other than `),ls(163,`code`),xC(164,`<input>`),hu(),xC(165,`, floating labels are only available on
          `),ls(166,`code`),xC(167,`<cSelect>`),hu(),xC(168,`s. They work in the same way, but unlike
          `),ls(169,`code`),xC(170,`<input>`),hu(),xC(171,`s, they'll always show the
          `),ls(172,`code`),xC(173,`<label>`),hu(),xC(174,` in its floated state.
          `),ls(175,`strong`),xC(176,`
            Selects with `),ls(177,`code`),xC(178,`size`),hu(),xC(179,` and `),ls(180,`code`),xC(181,`multiple`),hu(),xC(182,` are not supported.
          `),hu(),xC(183,`
        `),hu(),xC(184,`
        `),ls(185,`app-docs-example`,19),xC(186,`
          `),ls(187,`div`,8),xC(188,`
            `),ls(189,`select`,20),xC(190,`
              `),ls(191,`option`),xC(192,`Open this select menu`),hu(),xC(193,`
              `),ls(194,`option`,21),xC(195,`One`),hu(),xC(196,`
              `),ls(197,`option`,22),xC(198,`Two`),hu(),xC(199,`
              `),ls(200,`option`,23),xC(201,`Three`),hu(),xC(202,`
            `),hu(),xC(203,`
            `),ls(204,`label`,24),xC(205,`Works with selects`),hu(),xC(206,`
          `),hu(),xC(207,`
        `),hu(),xC(208,`
      `),hu(),xC(209,`
    `),hu(),xC(210,`
  `),hu(),xC(211,`
  `),ls(212,`c-col`,0),xC(213,`
    `),ls(214,`c-card`,2),xC(215,`
      `),ls(216,`c-card-header`),xC(217,`
        `),ls(218,`strong`),xC(219,`Angular Floating labels`),hu(),xC(220,` `),ls(221,`small`),xC(222,`Layout`),hu(),xC(223,`
      `),hu(),xC(224,`
      `),ls(225,`c-card-body`),xC(226,`
        `),ls(227,`p`,3),xC(228,`
          When working with the CoreUI for Bootstrap grid system, be sure to place form elements
          within column classes.
        `),hu(),xC(229,`
        `),ls(230,`app-docs-example`,25),xC(231,`
          `),ls(232,`c-row`,26),xC(233,`
            `),ls(234,`c-col`,27),xC(235,`
              `),ls(236,`div`,8),xC(237,`
                `),Nm(238,`input`,28),xC(239,`
                `),ls(240,`label`,29),xC(241,`Email address`),hu(),xC(242,`
              `),hu(),xC(243,`
            `),hu(),xC(244,`
            `),ls(245,`c-col`,27),xC(246,`
              `),ls(247,`div`,8),xC(248,`
                `),ls(249,`select`,30),xC(250,`
                  `),ls(251,`option`),xC(252,`Open this select menu`),hu(),xC(253,`
                  `),ls(254,`option`,21),xC(255,`One`),hu(),xC(256,`
                  `),ls(257,`option`,22),xC(258,`Two`),hu(),xC(259,`
                  `),ls(260,`option`,23),xC(261,`Three`),hu(),xC(262,`
                `),hu(),xC(263,`
                `),ls(264,`label`,31),xC(265,`Works with selects`),hu(),xC(266,`
              `),hu(),xC(267,`
            `),hu(),xC(268,`
          `),hu(),xC(269,`
        `),hu(),xC(270,`
      `),hu(),xC(271,`
    `),hu(),xC(272,`
  `),hu(),xC(273,`
`),hu()),l&2&&(lw(45),Mm(`cFormFloating`,!0),lw(91),zm(`height`,100,`px`),lw(96),Mm(`gutter`,UC(4,G)))},dependencies:[U2,I1,Io,t1,xo,$,F2,Jc,jy,Wu,GE,e0,n0,KC,Gu,wM,O2,qy,z2,c],encapsulation:2})}};export{O as FloatingLabelsComponent};
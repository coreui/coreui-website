import{t as E}from"./chunk-Yb7wI2r0.js";import{t as c}from"./chunk-BA5948So.js";import{$i as vle,A as FH,Cn as Za,E as Ele,Er as hte,J as Ite,Jt as Tle,K as Ile,Lr as kU,Ot as P,S as Dle,Wn as bte,_ as Cte,a as A,br as gle,dn as Xa,ea as vn,g as Cle,h as Ce,ht as Mte,l as B,ma as yte,na as w,t as $,tn as Vi,vi as pU,zt as Re}from"./main-ZNGSRLVT.js";var G=()=>({g:2});var O=class m{static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=A({type:m,selectors:[[`app-floating-labels`]],decls:274,vars:5,consts:[[`xs`,`12`],[`href`,`forms/floating-labels`,`title`,`Floating Labels`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/floating-labels`],[1,`mb-3`,3,`cFormFloating`],[`cFormControl`,``,`id`,`floatingInput`,`placeholder`,`name@example.com`,`type`,`email`],[`cLabel`,``,`for`,`floatingInput`],[`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingPassword`,`placeholder`,`Password`,`type`,`password`],[`cLabel`,``,`for`,`floatingPassword`],[`cForm`,``,`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingInputValue`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`test@example.com`],[`cLabel`,``,`for`,`floatingInputValue`],[`href`,`forms/floating-labels#textareas`],[`cFormControl`,``,`id`,`floatingTextarea`,`placeholder`,`Leave a comment here`,`type`,`text`],[`cLabel`,``,`for`,`floatingTextarea`],[`cFormControl`,``,`id`,`floatingTextarea2`,`placeholder`,`Leave a comment here`],[`cLabel`,``,`for`,`floatingTextarea2`],[`href`,`forms/floating-labels#selects`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelect`],[`value`,`1`],[`value`,`2`],[`value`,`3`],[`cLabel`,``,`for`,`floatingSelect`],[`href`,`forms/floating-labels#layout`],[3,`gutter`],[`md`,``],[`cFormControl`,``,`id`,`floatingInputGrid`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`email@example.com`],[`cLabel`,``,`for`,`floatingInputGrid`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelectGrid`],[`cLabel`,``,`for`,`floatingSelectGrid`]],template:function(l,P$1){l&1&&(P(0,`c-row`),Ce(1,`
  `),P(2,`c-col`,0),Ce(3,`
    `),Re(4,`app-docs-components`,1),Ce(5,`
    `),P(6,`c-card`,2),Ce(7,`
      `),P(8,`c-card-header`),Ce(9,`
        `),P(10,`strong`),Ce(11,`Angular Floating labels`),B(),Ce(12,`
      `),B(),Ce(13,`
      `),P(14,`c-card-body`),Ce(15,`
        `),P(16,`p`,3),Ce(17,`
          Wrap a pair of `),P(18,`code`),Ce(19,`<cFormControl>`),B(),Ce(20,` and `),P(21,`code`),Ce(22,`<label>`),B(),Ce(23,`
          elements in `),P(24,`code`),Ce(25,`cFormControl`),B(),Ce(26,` to enable floating labels with textual form
          fields. A `),P(27,`code`),Ce(28,`placeholder`),B(),Ce(29,` is required on each `),P(30,`code`),Ce(31,`<input>`),B(),Ce(32,`
          as our method of CSS-only floating labels uses the `),P(33,`code`),Ce(34,`:placeholder-shown`),B(),Ce(35,`
          pseudo-element. Also note that the `),P(36,`code`),Ce(37,`<cFormControl>`),B(),Ce(38,` must come first so
          we can utilize a sibling selector (e.g., `),P(39,`code`),Ce(40,`~`),B(),Ce(41,`).
        `),B(),Ce(42,`
        `),P(43,`app-docs-example`,4),Ce(44,`
          `),P(45,`div`,5),Ce(46,`
            `),Re(47,`input`,6),Ce(48,`
            `),P(49,`label`,7),Ce(50,`Email address`),B(),Ce(51,`
          `),B(),Ce(52,`
          `),P(53,`div`,8),Ce(54,`
            `),Re(55,`input`,9),Ce(56,`
            `),P(57,`label`,10),Ce(58,`Password`),B(),Ce(59,`
          `),B(),Ce(60,`
        `),B(),Ce(61,`
        `),P(62,`p`,3),Ce(63,`
          When there's a `),P(64,`code`),Ce(65,`value`),B(),Ce(66,` already defined, `),P(67,`code`),Ce(68,`<label>`),B(),Ce(69,`
          s will automatically adjust to their floated position.
        `),B(),Ce(70,`
        `),P(71,`app-docs-example`,4),Ce(72,`
          `),P(73,`form`,11),Ce(74,`
            `),Re(75,`input`,12),Ce(76,`
            `),P(77,`label`,13),Ce(78,`Input with value`),B(),Ce(79,`
          `),B(),Ce(80,`
        `),B(),Ce(81,`
      `),B(),Ce(82,`
    `),B(),Ce(83,`
  `),B(),Ce(84,`
  `),P(85,`c-col`,0),Ce(86,`
    `),P(87,`c-card`,2),Ce(88,`
      `),P(89,`c-card-header`),Ce(90,`
        `),P(91,`strong`),Ce(92,`Angular Floating labels`),B(),Ce(93,` `),P(94,`small`),Ce(95,`Textareas`),B(),Ce(96,`
      `),B(),Ce(97,`
      `),P(98,`c-card-body`),Ce(99,`
        `),P(100,`p`,3),Ce(101,`
          By default, `),P(102,`code`),Ce(103,`<textarea>`),B(),Ce(104,`s will be the same height as
          `),P(105,`code`),Ce(106,`<input>`),B(),Ce(107,`s.
        `),B(),Ce(108,`
        `),P(109,`app-docs-example`,14),Ce(110,`
          `),P(111,`div`,8),Ce(112,`
            `),Re(113,`textarea`,15),Ce(114,`
            `),P(115,`label`,16),Ce(116,`Comments`),B(),Ce(117,`
          `),B(),Ce(118,`
        `),B(),Ce(119,`
        `),P(120,`p`,3),Ce(121,`
          To set a custom height on your `),P(122,`code`),Ce(123,`<textarea>`),B(),Ce(124,`, do not use the
          `),P(125,`code`),Ce(126,`rows`),B(),Ce(127,` attribute. Instead, set an explicit `),P(128,`code`),Ce(129,`height`),B(),Ce(130,` (either
          inline or via custom CSS).
        `),B(),Ce(131,`
        `),P(132,`app-docs-example`,14),Ce(133,`
          `),P(134,`div`,8),Ce(135,`
            `),Re(136,`textarea`,17),Ce(137,`
            `),P(138,`label`,18),Ce(139,`Comments`),B(),Ce(140,`
          `),B(),Ce(141,`
        `),B(),Ce(142,`
      `),B(),Ce(143,`
    `),B(),Ce(144,`
  `),B(),Ce(145,`
  `),P(146,`c-col`,0),Ce(147,`
    `),P(148,`c-card`,2),Ce(149,`
      `),P(150,`c-card-header`),Ce(151,`
        `),P(152,`strong`),Ce(153,`Angular Floating labels`),B(),Ce(154,` `),P(155,`small`),Ce(156,`Selects`),B(),Ce(157,`
      `),B(),Ce(158,`
      `),P(159,`c-card-body`),Ce(160,`
        `),P(161,`p`,3),Ce(162,`
          Other than `),P(163,`code`),Ce(164,`<input>`),B(),Ce(165,`, floating labels are only available on
          `),P(166,`code`),Ce(167,`<cSelect>`),B(),Ce(168,`s. They work in the same way, but unlike
          `),P(169,`code`),Ce(170,`<input>`),B(),Ce(171,`s, they'll always show the
          `),P(172,`code`),Ce(173,`<label>`),B(),Ce(174,` in its floated state.
          `),P(175,`strong`),Ce(176,`
            Selects with `),P(177,`code`),Ce(178,`size`),B(),Ce(179,` and `),P(180,`code`),Ce(181,`multiple`),B(),Ce(182,` are not supported.
          `),B(),Ce(183,`
        `),B(),Ce(184,`
        `),P(185,`app-docs-example`,19),Ce(186,`
          `),P(187,`div`,8),Ce(188,`
            `),P(189,`select`,20),Ce(190,`
              `),P(191,`option`),Ce(192,`Open this select menu`),B(),Ce(193,`
              `),P(194,`option`,21),Ce(195,`One`),B(),Ce(196,`
              `),P(197,`option`,22),Ce(198,`Two`),B(),Ce(199,`
              `),P(200,`option`,23),Ce(201,`Three`),B(),Ce(202,`
            `),B(),Ce(203,`
            `),P(204,`label`,24),Ce(205,`Works with selects`),B(),Ce(206,`
          `),B(),Ce(207,`
        `),B(),Ce(208,`
      `),B(),Ce(209,`
    `),B(),Ce(210,`
  `),B(),Ce(211,`
  `),P(212,`c-col`,0),Ce(213,`
    `),P(214,`c-card`,2),Ce(215,`
      `),P(216,`c-card-header`),Ce(217,`
        `),P(218,`strong`),Ce(219,`Angular Floating labels`),B(),Ce(220,` `),P(221,`small`),Ce(222,`Layout`),B(),Ce(223,`
      `),B(),Ce(224,`
      `),P(225,`c-card-body`),Ce(226,`
        `),P(227,`p`,3),Ce(228,`
          When working with the CoreUI for Bootstrap grid system, be sure to place form elements
          within column classes.
        `),B(),Ce(229,`
        `),P(230,`app-docs-example`,25),Ce(231,`
          `),P(232,`c-row`,26),Ce(233,`
            `),P(234,`c-col`,27),Ce(235,`
              `),P(236,`div`,8),Ce(237,`
                `),Re(238,`input`,28),Ce(239,`
                `),P(240,`label`,29),Ce(241,`Email address`),B(),Ce(242,`
              `),B(),Ce(243,`
            `),B(),Ce(244,`
            `),P(245,`c-col`,27),Ce(246,`
              `),P(247,`div`,8),Ce(248,`
                `),P(249,`select`,30),Ce(250,`
                  `),P(251,`option`),Ce(252,`Open this select menu`),B(),Ce(253,`
                  `),P(254,`option`,21),Ce(255,`One`),B(),Ce(256,`
                  `),P(257,`option`,22),Ce(258,`Two`),B(),Ce(259,`
                  `),P(260,`option`,23),Ce(261,`Three`),B(),Ce(262,`
                `),B(),Ce(263,`
                `),P(264,`label`,31),Ce(265,`Works with selects`),B(),Ce(266,`
              `),B(),Ce(267,`
            `),B(),Ce(268,`
          `),B(),Ce(269,`
        `),B(),Ce(270,`
      `),B(),Ce(271,`
    `),B(),Ce(272,`
  `),B(),Ce(273,`
`),B()),l&2&&(w(45),$(`cFormFloating`,!0),w(91),Vi(`height`,100,`px`),w(96),$(`gutter`,vn(4,G)))},dependencies:[Ele,kU,Za,pU,Xa,E,Cle,vle,Dle,Mte,yte,bte,Cte,hte,Ite,FH,gle,Ile,Tle,c],encapsulation:2})}};export{O as FloatingLabelsComponent};
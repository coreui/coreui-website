import{t as E}from"./chunk-CJ09X4a3.js";import{t as c}from"./chunk-B2ea2GnE.js";import{$t as S,A as F,Bt as Ple,Ct as Nle,F as Fte,Ft as Ote,N as Fle,On as Za,Qt as Rte,Ur as kle,W as Hle,Wt as Pte,Xi as vn,_n as Xa,a as A,ct as L,dn as Ule,jt as Oe,k as Ete,la as xle,ln as UU,ma as ye,n as $H,t as $,ua as xte,un as Ui,v as DU}from"./main-TH7QW54T.js";var G=()=>({g:2});var O=class m{static{this.ɵfac=function(l){return new(l||m)}}static{this.ɵcmp=A({type:m,selectors:[[`app-floating-labels`]],decls:274,vars:5,consts:[[`xs`,`12`],[`href`,`forms/floating-labels`,`title`,`Floating Labels`],[1,`mb-4`],[1,`text-body-secondary`,`small`],[`href`,`forms/floating-labels`],[1,`mb-3`,3,`cFormFloating`],[`cFormControl`,``,`id`,`floatingInput`,`placeholder`,`name@example.com`,`type`,`email`],[`cLabel`,``,`for`,`floatingInput`],[`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingPassword`,`placeholder`,`Password`,`type`,`password`],[`cLabel`,``,`for`,`floatingPassword`],[`cForm`,``,`cFormFloating`,``],[`cFormControl`,``,`id`,`floatingInputValue`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`test@example.com`],[`cLabel`,``,`for`,`floatingInputValue`],[`href`,`forms/floating-labels#textareas`],[`cFormControl`,``,`id`,`floatingTextarea`,`placeholder`,`Leave a comment here`,`type`,`text`],[`cLabel`,``,`for`,`floatingTextarea`],[`cFormControl`,``,`id`,`floatingTextarea2`,`placeholder`,`Leave a comment here`],[`cLabel`,``,`for`,`floatingTextarea2`],[`href`,`forms/floating-labels#selects`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelect`],[`value`,`1`],[`value`,`2`],[`value`,`3`],[`cLabel`,``,`for`,`floatingSelect`],[`href`,`forms/floating-labels#layout`],[3,`gutter`],[`md`,``],[`cFormControl`,``,`id`,`floatingInputGrid`,`placeholder`,`name@example.com`,`type`,`email`,`value`,`email@example.com`],[`cLabel`,``,`for`,`floatingInputGrid`],[`aria-label`,`Floating label select example`,`cSelect`,``,`id`,`floatingSelectGrid`],[`cLabel`,``,`for`,`floatingSelectGrid`]],template:function(l,P){l&1&&(F(0,`c-row`),ye(1,`
  `),F(2,`c-col`,0),ye(3,`
    `),Oe(4,`app-docs-components`,1),ye(5,`
    `),F(6,`c-card`,2),ye(7,`
      `),F(8,`c-card-header`),ye(9,`
        `),F(10,`strong`),ye(11,`Angular Floating labels`),L(),ye(12,`
      `),L(),ye(13,`
      `),F(14,`c-card-body`),ye(15,`
        `),F(16,`p`,3),ye(17,`
          Wrap a pair of `),F(18,`code`),ye(19,`<cFormControl>`),L(),ye(20,` and `),F(21,`code`),ye(22,`<label>`),L(),ye(23,`
          elements in `),F(24,`code`),ye(25,`cFormControl`),L(),ye(26,` to enable floating labels with textual form
          fields. A `),F(27,`code`),ye(28,`placeholder`),L(),ye(29,` is required on each `),F(30,`code`),ye(31,`<input>`),L(),ye(32,`
          as our method of CSS-only floating labels uses the `),F(33,`code`),ye(34,`:placeholder-shown`),L(),ye(35,`
          pseudo-element. Also note that the `),F(36,`code`),ye(37,`<cFormControl>`),L(),ye(38,` must come first so
          we can utilize a sibling selector (e.g., `),F(39,`code`),ye(40,`~`),L(),ye(41,`).
        `),L(),ye(42,`
        `),F(43,`app-docs-example`,4),ye(44,`
          `),F(45,`div`,5),ye(46,`
            `),Oe(47,`input`,6),ye(48,`
            `),F(49,`label`,7),ye(50,`Email address`),L(),ye(51,`
          `),L(),ye(52,`
          `),F(53,`div`,8),ye(54,`
            `),Oe(55,`input`,9),ye(56,`
            `),F(57,`label`,10),ye(58,`Password`),L(),ye(59,`
          `),L(),ye(60,`
        `),L(),ye(61,`
        `),F(62,`p`,3),ye(63,`
          When there's a `),F(64,`code`),ye(65,`value`),L(),ye(66,` already defined, `),F(67,`code`),ye(68,`<label>`),L(),ye(69,`
          s will automatically adjust to their floated position.
        `),L(),ye(70,`
        `),F(71,`app-docs-example`,4),ye(72,`
          `),F(73,`form`,11),ye(74,`
            `),Oe(75,`input`,12),ye(76,`
            `),F(77,`label`,13),ye(78,`Input with value`),L(),ye(79,`
          `),L(),ye(80,`
        `),L(),ye(81,`
      `),L(),ye(82,`
    `),L(),ye(83,`
  `),L(),ye(84,`
  `),F(85,`c-col`,0),ye(86,`
    `),F(87,`c-card`,2),ye(88,`
      `),F(89,`c-card-header`),ye(90,`
        `),F(91,`strong`),ye(92,`Angular Floating labels`),L(),ye(93,` `),F(94,`small`),ye(95,`Textareas`),L(),ye(96,`
      `),L(),ye(97,`
      `),F(98,`c-card-body`),ye(99,`
        `),F(100,`p`,3),ye(101,`
          By default, `),F(102,`code`),ye(103,`<textarea>`),L(),ye(104,`s will be the same height as
          `),F(105,`code`),ye(106,`<input>`),L(),ye(107,`s.
        `),L(),ye(108,`
        `),F(109,`app-docs-example`,14),ye(110,`
          `),F(111,`div`,8),ye(112,`
            `),Oe(113,`textarea`,15),ye(114,`
            `),F(115,`label`,16),ye(116,`Comments`),L(),ye(117,`
          `),L(),ye(118,`
        `),L(),ye(119,`
        `),F(120,`p`,3),ye(121,`
          To set a custom height on your `),F(122,`code`),ye(123,`<textarea>`),L(),ye(124,`, do not use the
          `),F(125,`code`),ye(126,`rows`),L(),ye(127,` attribute. Instead, set an explicit `),F(128,`code`),ye(129,`height`),L(),ye(130,` (either
          inline or via custom CSS).
        `),L(),ye(131,`
        `),F(132,`app-docs-example`,14),ye(133,`
          `),F(134,`div`,8),ye(135,`
            `),Oe(136,`textarea`,17),ye(137,`
            `),F(138,`label`,18),ye(139,`Comments`),L(),ye(140,`
          `),L(),ye(141,`
        `),L(),ye(142,`
      `),L(),ye(143,`
    `),L(),ye(144,`
  `),L(),ye(145,`
  `),F(146,`c-col`,0),ye(147,`
    `),F(148,`c-card`,2),ye(149,`
      `),F(150,`c-card-header`),ye(151,`
        `),F(152,`strong`),ye(153,`Angular Floating labels`),L(),ye(154,` `),F(155,`small`),ye(156,`Selects`),L(),ye(157,`
      `),L(),ye(158,`
      `),F(159,`c-card-body`),ye(160,`
        `),F(161,`p`,3),ye(162,`
          Other than `),F(163,`code`),ye(164,`<input>`),L(),ye(165,`, floating labels are only available on
          `),F(166,`code`),ye(167,`<cSelect>`),L(),ye(168,`s. They work in the same way, but unlike
          `),F(169,`code`),ye(170,`<input>`),L(),ye(171,`s, they'll always show the
          `),F(172,`code`),ye(173,`<label>`),L(),ye(174,` in its floated state.
          `),F(175,`strong`),ye(176,`
            Selects with `),F(177,`code`),ye(178,`size`),L(),ye(179,` and `),F(180,`code`),ye(181,`multiple`),L(),ye(182,` are not supported.
          `),L(),ye(183,`
        `),L(),ye(184,`
        `),F(185,`app-docs-example`,19),ye(186,`
          `),F(187,`div`,8),ye(188,`
            `),F(189,`select`,20),ye(190,`
              `),F(191,`option`),ye(192,`Open this select menu`),L(),ye(193,`
              `),F(194,`option`,21),ye(195,`One`),L(),ye(196,`
              `),F(197,`option`,22),ye(198,`Two`),L(),ye(199,`
              `),F(200,`option`,23),ye(201,`Three`),L(),ye(202,`
            `),L(),ye(203,`
            `),F(204,`label`,24),ye(205,`Works with selects`),L(),ye(206,`
          `),L(),ye(207,`
        `),L(),ye(208,`
      `),L(),ye(209,`
    `),L(),ye(210,`
  `),L(),ye(211,`
  `),F(212,`c-col`,0),ye(213,`
    `),F(214,`c-card`,2),ye(215,`
      `),F(216,`c-card-header`),ye(217,`
        `),F(218,`strong`),ye(219,`Angular Floating labels`),L(),ye(220,` `),F(221,`small`),ye(222,`Layout`),L(),ye(223,`
      `),L(),ye(224,`
      `),F(225,`c-card-body`),ye(226,`
        `),F(227,`p`,3),ye(228,`
          When working with the CoreUI for Bootstrap grid system, be sure to place form elements
          within column classes.
        `),L(),ye(229,`
        `),F(230,`app-docs-example`,25),ye(231,`
          `),F(232,`c-row`,26),ye(233,`
            `),F(234,`c-col`,27),ye(235,`
              `),F(236,`div`,8),ye(237,`
                `),Oe(238,`input`,28),ye(239,`
                `),F(240,`label`,29),ye(241,`Email address`),L(),ye(242,`
              `),L(),ye(243,`
            `),L(),ye(244,`
            `),F(245,`c-col`,27),ye(246,`
              `),F(247,`div`,8),ye(248,`
                `),F(249,`select`,30),ye(250,`
                  `),F(251,`option`),ye(252,`Open this select menu`),L(),ye(253,`
                  `),F(254,`option`,21),ye(255,`One`),L(),ye(256,`
                  `),F(257,`option`,22),ye(258,`Two`),L(),ye(259,`
                  `),F(260,`option`,23),ye(261,`Three`),L(),ye(262,`
                `),L(),ye(263,`
                `),F(264,`label`,31),ye(265,`Works with selects`),L(),ye(266,`
              `),L(),ye(267,`
            `),L(),ye(268,`
          `),L(),ye(269,`
        `),L(),ye(270,`
      `),L(),ye(271,`
    `),L(),ye(272,`
  `),L(),ye(273,`
`),L()),l&2&&(S(45),$(`cFormFloating`,!0),S(91),Ui(`height`,100,`px`),S(96),$(`gutter`,vn(4,G)))},dependencies:[Hle,UU,Za,DU,Xa,E,kle,xle,Fle,Pte,xte,Rte,Ote,Ete,Fte,$H,Nle,Ple,Ule,c],encapsulation:2})}};export{O as FloatingLabelsComponent};